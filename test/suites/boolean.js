import { suite } from 'uvu';
import * as assert from 'assert';

export default function (klona) {
	const Booleans = suite('Boolean');

	Booleans('boolean', () => {
		const input = true;
		let output = klona(input);

		assert.deepEqual(input, output);

		output = false;
		assert.equal(input, true);
	});

	Booleans('boxed', () => {
		const input = new Boolean(true);
		input.custom = { value: 123 };

		const output = klona(input);

		assert.notEqual(output, input);
		assert.deepEqual(output, input);
		assert.equal(output.valueOf(), true);

		output.custom.value = 456;
		assert.equal(input.custom.value, 123);
	});

	Booleans.run();
}
