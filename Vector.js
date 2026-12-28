class Vector {
    constructor(x = 0, y = 0) {
        this.x = x
        this.y = y
    }
    add(other) {
        if (!(other instanceof Vector)) { throw new Error("Argument is not a Vector")}
        this.x += other.x
        this.y += other.y
        return this // allows method chaining, got from Gemini AI overview
    }
    static add(v1, v2) {
        if (!(v1 instanceof Vector && v2 instanceof Vector)) { throw new Error("An argument is not a Vector")}
        return new Vector(v1.x + v2.x, v1.y + v2.y)
    }
    sub(other) {
        if (!(other instanceof Vector)) { throw new Error("Argument is not a Vector")}

        this.x -= other.x
        this.y -= other.y
        return this
    }
    static sub(v1, v2) {
        if (!(v1 instanceof Vector && v2 instanceof Vector)) { throw new Error("An argument is not a Vector")}
        return new Vector(v1.x - v2.x, v1.y - v2.y)
    }
    mult(other) {
        if (!(other instanceof Vector || typeof other === "number")) { throw new Error("Argument is not a Vector or a Number")}

        if (other instanceof Vector) {
            this.x *= other.x
            this.y *= other.y
        } else if (typeof other === "number") {
            this.x *= other
            this.y *= other
        }
        return this
    }
    static mult(v1, v2) {
        if (!(v1 instanceof Vector && v2 instanceof Vector) && !(v1 instanceof Vector && typeof v2 === "number")) { throw new Error("An argument is not a Vector or a Number")}
        if (v1 instanceof Vector && v2 instanceof Vector) {
            return new Vector(v1.x * v2.x, v1.y * v2.y)
        } else if (v1 instanceof Vector && typeof v2 === "number") {
            return new Vector(v1.x * v2, v1.y * v2)
        }
    }
    div(other) {
        if (!(other instanceof Vector || typeof other === "number")) { throw new Error("Argument is not a Vector or a Number")}

        if (other instanceof Vector) {
            this.x /= other.x
            this.y /= other.y
        } else if (typeof other === "number") {
            this.x /= other
            this.y /= other
        }
        return this
    }
    static div(v1, v2) {
        if (!(v1 instanceof Vector && v2 instanceof Vector) && !(v1 instanceof Vector && typeof v2 === "number")) { throw new Error("An argument is not a Vector or a Number")}
        if (v1 instanceof Vector && v2 instanceof Vector) {
            return new Vector(v1.x / v2.x, v1.y / v2.y)
        } else if (v1 instanceof Vector && typeof v2 === "number") {
            return new Vector(v1.x / v2, v1.y / v2)
        }
    }

    mag() {
        return Math.sqrt(this.x**2 + this.y**2)
    }
    normalize() {
        const magnitude = this.mag()
        this.x /= magnitude
        this.y /= magnitude
        return this
    }
}