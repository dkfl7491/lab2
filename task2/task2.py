N = int(input("Введите N (количество планет): "))
V = int(input("Введите V (ёмкость бака): "))
print(f"Введите {N-1} расстояний R:")
R = list(map(int, input().split()))

fuel, refuels = V, 0
for d in R:
    if d > V:
        print("θ")
        break
    if fuel < d:
        refuels += 1
        fuel = V
    fuel -= d
else:
    print(refuels)