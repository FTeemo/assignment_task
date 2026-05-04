# A. Mystic Waves

## Problem Summary
Given `x` and `n`, compute the sum of the alternating sequence `x, -x, x, -x, ...` of length `n`.

## Solution
- If `n` is even, the positive and negative terms cancel out → **0**.
- If `n` is odd, one extra `+x` remains → **x**.
- O(1) per test case.

## How to Run
```bash
python3 A/solution.py < input.txt
```
Or pipe input directly:
```bash
echo -e "4\n1 4\n2 5\n3 6\n4 7" | python3 A/solution.py
```

## Assumptions
- Input format: first line `t`, then `t` lines of `x n`.
- Constraints as stated: 1 ≤ x, n ≤ 10, t ≤ 100.
