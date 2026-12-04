function parseCount(a) {
    const parse = Number.parseFloat(a);
    if (parse !== parse) {
        throw new Error("Невалидное значение");
    }
    return parse;
}

function validateCount(a) {
    try {
        const parse1 = parseCount(a);
        return parse1;
    } catch (error) {
       return error;
    }
}

class Triangle {
    constructor(a, b, c) {
        this.a = a;
        this.b = b;
        this.c = c;
        if ((this.a + this.b) <= this.c || (this.c + this.b) <= this.a || (this.a + this.c) <= this.b) {
            throw new Error("Треугольник с такими сторонами не существует");
        }
    }
    get perimeter() {
        return this.a + this.b + this.c;
    } 
    get area() {
        return Number(Math.sqrt((0.5 * (this.a + this.b + this.c)) * ((0.5 * (this.a + this.b + this.c)) - this.a) * ((0.5 * (this.a + this.b + this.c)) - this.b) * ((0.5 * (this.a + this.b + this.c)) - this.c)).toFixed(3))
    }
}

function getTriangle(a, b, c) {
    try {
        return new Triangle(a, b, c);
    } catch (error) {
        return {
            get area() {
                return ("Ошибка! Треугольник не существует");
            },
            get perimeter() {
                return ("Ошибка! Треугольник не существует");
            }
        };
    }
}