export default class TestClass {
    // 1. Обычное (публичное) поле, принадлежит каждому созданному экземпляру
    public counter: number = 0;

    // 2. Статическое поле, принадлежит самому классу, а не экземплярам
    public static counterStatic: number = 0;

    // 3. Статический метод, возвращающий число Пи
    public static PI(): number {
        return Math.PI;
    }

    // 4. Статический метод, округляющий число в большую сторону
    public static ceil(value: number): number {
        return Math.ceil(value);
    }
}
