import { suite } from 'uvu';
import * as assert from 'assert';

export default function (klona) {
	const Numbers = suite('Number');

	Numbers('number', () => {
		let input = 123;
		let output = klona(input);

		assert.deepEqual(input, output);

		output++;
		assert.equal(input, 123);

		input += 100;
		assert.equal(output, 124);
	});

	Numbers('boxed', () => {
		const input = new Number(123);
		input.custom = { value: 123 };

		const output = klona(input);

		assert.notEqual(output, input);
		assert.deepEqual(output, input);
		assert.equal(output.valueOf(), 123);

		output.custom.value = 456;
		assert.equal(input.custom.value, 123);
	});

	Numbers('boxed :: subclass', () => {
		class Cents extends Number {
			constructor(dollars) { super(dollars * 100); }
		}
		const input = new Cents(2);
		input.custom = { value: 123 };

		const output = klona(input);

		assert.notEqual(output, input);
		assert.ok(output instanceof Cents);
		assert.equal(output.valueOf(), 200);

		output.custom.value = 456;
		assert.equal(input.custom.value, 123);
	});

	Numbers.run();
}
