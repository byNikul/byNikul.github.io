%% AE350 Analytical Solver - Pratt, Warren, and Flat Trusses
% Exports one CSV per truss: pratt_truss.csv, warren_truss.csv, flat_truss.csv.
% Outputs per row: max_disp_center_m, max_stress_Pa, and crit_load_yield_N
clear; clc;

P_base = 100e3;   % 100 kN downward load at center (N)

mats = { ...
    struct('Name', 'Steel',    'E_sweep', [190, 195, 200, 205], 'E_base', 200, 'Sy_MPa', 250), ...
    struct('Name', 'Aluminum', 'E_sweep', [60, 65, 70, 75],     'E_base', 70,  'Sy_MPa', 276), ...
    struct('Name', 'Titanium', 'E_sweep', [100, 105, 110, 115], 'E_base', 110, 'Sy_MPa', 880) ...
};
dims_mm    = [15, 20, 25, 30];
trussTypes = {'pratt', 'warren', 'flat'};

for tIdx = 1:numel(trussTypes)
    tType = trussTypes{tIdx};
    [VWK_cy, maxF_N, loadNode, centerNode] = getTrussMechanics(tType, P_base);
    allRows = {};

    for mIdx = 1:numel(mats)
        m = mats{mIdx};
        sy_Pa = m.Sy_MPa * 1e6;

        % Case a (all three materials): vary E, circle, radius = 25 mm
        for eVal = m.E_sweep
            isBase = (eVal == m.E_base);
            allRows(end+1, :) = buildRow(m.Name, 'a', 'E', eVal, 'circle', 25, eVal, ...
                VWK_cy, maxF_N, P_base, sy_Pa, isBase); %#ok<SAGROW>
        end

        % Steel only: Case b (circle radius sweep) and Case c (square half-length sweep)
        if strcmpi(m.Name, 'Steel')
            for rVal = dims_mm
                allRows(end+1, :) = buildRow(m.Name, 'b', 'Radius (circle)', rVal, 'circle', rVal, m.E_base, ...
                    VWK_cy, maxF_N, P_base, sy_Pa, false); %#ok<SAGROW>
            end
            for hVal = dims_mm
                allRows(end+1, :) = buildRow(m.Name, 'c', 'Half-length (square)', hVal, 'square', hVal, m.E_base, ...
                    VWK_cy, maxF_N, P_base, sy_Pa, false); %#ok<SAGROW>
            end
        end
    end

    T = cell2table(allRows, 'VariableNames', { ...
        'Material', 'Case', 'Variable_Parameter', 'Parameter_Value', 'shape', ...
        'radius_half_length_mm', 'cross_sectional_area_m2', ...
        'Youngs_Modulus_GPa', 'max_disp_center_m', ...
        'max_stress_Pa', 'crit_load_yield_N'});

    csvFile = sprintf('%s_truss.csv', tType);
    writetable(T, csvFile);
    fprintf('Exported %s (%d rows; LoadNode=%d, CenterNode=%d)\n', ...
        csvFile, height(T), loadNode, centerNode);
end

%% Build one table row (crit_load_yield_N only populated on base model row)
function r = buildRow(matName, caseID, varParam, paramVal, shp, dim_mm, E_GPa, ...
                      vwk_cy, maxF_N, P_base_N, sy_Pa, isBase)
    d_m = dim_mm / 1000.0;
    if strcmpi(shp, 'circle')
        area_m2 = pi * d_m^2;
    else
        area_m2 = (2 * d_m)^2;
    end
    E_Pa = E_GPa * 1e9;
    disp_center_m = vwk_cy / (area_m2 * E_Pa);
    max_stress_Pa = maxF_N / area_m2;
    if isBase
        crit_load_yield_N = P_base_N * (sy_Pa / max_stress_Pa);
    else
        crit_load_yield_N = NaN;
    end
    r = {matName, caseID, varParam, paramVal, shp, dim_mm, area_m2, E_GPa, ...
         disp_center_m, max_stress_Pa, crit_load_yield_N};
end

%% Truss geometry & virtual work solver for Pratt, Warren, and Flat
function [vwk_cy, maxF_N, loadNode, centerNode] = getTrussMechanics(tType, P_base)
    b = 4.0;
    switch lower(tType)
        case 'pratt'
            h = 4.0;
            nodeIDs = [0, 1, 2, 3, 4, 7, 6, 5];
            coords = [0.0, 0.0; b, 0.0; 2*b, 0.0; 3*b, 0.0; 4*b, 0.0;
                      b, h; 2*b, h; 3*b, h];
            members = [0,1; 1,2; 2,3; 3,4;
                       7,6; 6,5;
                       1,7; 2,6; 3,5;
                       0,7; 7,2; 2,5; 5,4];
            pinNode = 0; rollerNode = 4; loadNode = 6; centerNode = 2;

        case 'warren'
            h = sqrt(4.0^2 - 2.0^2);
            nodeIDs = [0, 1, 2, 3, 4, 5, 6, 7, 8];
            coords = [0.0, 0.0; b, 0.0; 2*b, 0.0; 3*b, 0.0; 4*b, 0.0;
                      0.5*b, h; 1.5*b, h; 2.5*b, h; 3.5*b, h];
            members = [0,1; 1,2; 2,3; 3,4;
                       5,6; 6,7; 7,8;
                       0,5; 5,1; 1,6; 6,2; 2,7; 7,3; 3,8; 8,4];
            pinNode = 0; rollerNode = 4; loadNode = 2; centerNode = 2;

        case 'flat'
            h = 4.0;
            nodeIDs = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
            coords = [0.0, 0.0; b, 0.0; 2*b, 0.0; 3*b, 0.0; 4*b, 0.0;
                      0.0, h; b, h; 2*b, h; 3*b, h; 4*b, h];
            % Flipped diagonals: (5,1), (6,2), (2,8), (3,9)
            members = [0,1; 1,2; 2,3; 3,4;
                       5,6; 6,7; 7,8; 8,9;
                       0,5; 1,6; 2,7; 3,8; 4,9;
                       5,1; 6,2; 2,8; 3,9];
            pinNode = 0; rollerNode = 4; loadNode = 7; centerNode = 2;

        otherwise
            error('Unknown truss type: %s', tType);
    end

    nNodes   = length(nodeIDs);
    nMembers = size(members, 1);

    L = zeros(nMembers, 1);
    for m = 1:nMembers
        p1 = coords(nodeIDs == members(m,1), :);
        p2 = coords(nodeIDs == members(m,2), :);
        L(m) = hypot(p2(1) - p1(1), p2(2) - p1(2));
    end

    A_eq = zeros(2*nNodes, nMembers + 3);
    for m = 1:nMembers
        i1 = find(nodeIDs == members(m,1));
        i2 = find(nodeIDs == members(m,2));
        p1 = coords(i1, :);
        p2 = coords(i2, :);
        cx = (p2(1) - p1(1)) / L(m);
        cy = (p2(2) - p1(2)) / L(m);
        A_eq(2*i1 - 1, m) = A_eq(2*i1 - 1, m) + cx;
        A_eq(2*i1,     m) = A_eq(2*i1,     m) + cy;
        A_eq(2*i2 - 1, m) = A_eq(2*i2 - 1, m) - cx;
        A_eq(2*i2,     m) = A_eq(2*i2,     m) - cy;
    end

    idxPin = find(nodeIDs == pinNode);
    idxRol = find(nodeIDs == rollerNode);
    A_eq(2*idxPin - 1, nMembers + 1) = 1.0;
    A_eq(2*idxPin,     nMembers + 2) = 1.0;
    A_eq(2*idxRol,     nMembers + 3) = 1.0;

    F_actual = solveForces(A_eq, nodeIDs, nMembers, loadNode,   0.0, -P_base);
    Fbar_cy  = solveForces(A_eq, nodeIDs, nMembers, centerNode, 0.0, -1.0);
    vwk_cy   = sum(F_actual .* Fbar_cy .* L);
    maxF_N   = max(abs(F_actual));
end

function F_out = solveForces(A_eq, nodeIDs, nMembers, nid, fx, fy)
    rhs = zeros(size(A_eq, 1), 1);
    idx = find(nodeIDs == nid);
    rhs(2*idx - 1) = -fx;
    rhs(2*idx)     = -fy;
    sol   = A_eq \ rhs;
    F_out = sol(1:nMembers);
end