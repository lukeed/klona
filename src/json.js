export function klona(val) {
	var k, out, tmp, str=Object.prototype.toString.call(val);

	if (Array.isArray(val)) {
		out = Array(k=val.length);
		while (k--) out[k] = (tmp=val[k]) && typeof tmp === 'object' ? klona(tmp) : tmp;
		return out;
	}

	if (str === '[object Object]') {
		out = {}; // null
		for (k in val) {
			if (k === '__proto__') {
				Object.defineProperty(out, k, {
					value: klona(val[k]),
					configurable: true,
					enumerable: true,
					writable: true,
				});
			} else {
				out[k] = (tmp=val[k]) && typeof tmp === 'object' ? klona(tmp) : tmp;
			}
		}
		return out;
	}

	if (typeof val === 'object' && (str === '[object String]' || str === '[object Number]' || str === '[object Boolean]')) {
		if (str === '[object String]') out = Object(String.prototype.valueOf.call(val));
		else if (str === '[object Number]') out = Object(Number.prototype.valueOf.call(val));
		else out = Object(Boolean.prototype.valueOf.call(val));
		Object.setPrototypeOf(out, Object.getPrototypeOf(val));
		for (k in val) {
			if (str === '[object String]' && k < val.length) continue;
			if (k !== '__proto__' && out[k] !== val[k]) {
				out[k] = (tmp=val[k]) && typeof tmp === 'object' ? klona(tmp) : tmp;
			}
		}
		return out;
	}

	return val;
}
