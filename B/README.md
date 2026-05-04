# B. CargoCraft Fleet

## Problem Summary
Given total propulsion units `n`, find the minimum and maximum number of crafts possible using:
- Type A: 4 units
- Type B: 6 units

If impossible, output `-1`.

## Solution
- Reduce equation: `4a + 6b = n` → divide by 2: `2a + 3b = m` where `m = n/2`.
- Must have `n` even and `n >= 4` (n=2 is impossible).
- **Min crafts**: maximize Type B (6-unit). Start `b = floor(m/3)`, decrement until `m - 3b` is even (at most 1 step).
- **Max crafts**: maximize Type A (4-unit). Start `a = floor(m/2)`, decrement until `m - 2a` is divisible by 3 (at most 1 step).
- O(1) per test case using only integer arithmetic.

## How to Run
```bash
python3 B/solution.py < input.txt
```
Or:
```bash
echo -e "4\n4\n7\n24\n998244353998244352" | python3 B/solution.py
```

## Expected Output
```
1 1
-1
4 6
166374058999707392 249561088499561088
```

## Assumptions
- Input: first line `t`, then `t` lines each with one integer `n`.
- `1 ≤ n ≤ 10^18`, `1 ≤ t ≤ 1000`.
- Answer fits in 64-bit integer (Python int handles this natively).
