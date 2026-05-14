import math

def is_prime(n):
    if n < 2:
        return False

    for i in range(2, int(math.sqrt(n)) + 1):
        if n % i == 0:
            return False

    return True


n = int(input("Введите N: "))

distance = 0

while True:
    if is_prime(n - distance) or is_prime(n + distance):
        print("Результат:", distance)
        break

    distance += 1