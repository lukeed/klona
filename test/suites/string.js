import { suite } from 'uvu';
import * as assert from 'assert';

export default function (klona) {
	const Strings = suite('String');

	Strings('string', () => {
		let input = 'hello';
		let output = klona(input);

		assert.equal(input, output);

		output += ' world';
		assert.equal(input, 'hello');

		input += '123';
		assert.equal(output, 'hello world');
	});

	Strings('boxed', () => {
		const input = new String('hello');
		input.custom = { value: 123 };

		const output = klona(input);

		assert.notEqual(output, input);
		assert.deepEqual(output, input);
		assert.equal(output.valueOf(), 'hello');

		output.custom.value = 456;
		assert.equal(input.custom.value, 123);
	});

	Strings('boxed :: subclass', () => {
		class Tag extends String {
			constructor(value) { super('#' + value); }
		}
		const input = new Tag('hi');
		input.custom = { value: 123 };

		const output = klona(input);

		assert.notEqual(output, input);
		assert.ok(output instanceof Tag);
		assert.equal(output.valueOf(), '#hi');

		output.custom.value = 456;
		assert.equal(input.custom.value, 123);
	});

	Strings.run();
}
