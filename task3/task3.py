N = int(input("Введите N: "))
print(f"Введите {N} чисел:")

for i in range(N):
    x = int(input())
    if 100 <= x <= 999 and x // 100 == x % 10:
        print("Yes")
    else:
        print("No")