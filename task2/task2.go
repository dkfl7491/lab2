package main
import "fmt"

func main() {
    var N, V, d, fuel, refuels int
    
    fmt.Print("Введите N (количество планет): ")
    fmt.Scan(&N)
    fmt.Print("Введите V (ёмкость бака): ")
    fmt.Scan(&V)
    fmt.Printf("Введите %d расстояний R: ", N-1)
    
    fuel = V
    
    for i := 0; i < N-1; i++ {
        fmt.Scan(&d)
        if d > V { fmt.Println("θ"); return }
        if fuel < d { refuels++; fuel = V }
        fuel -= d
    }
    fmt.Println(refuels)
}