import { get, set, split } from '@polymer/polymer/lib/utils/path';
import { Column, GetPath, Item, Items } from './types';
import { columnSymbol } from './use-dom-columns';

interface DefaultComputeSource {
	externalValues?: unknown[];
	values?: unknown[];
	valuePath?: GetPath;
}

export const valuesFrom = (data: Items, valuePath: GetPath) => {
	return Array.isArray(data)
		? data
				.map((item) => get(item, valuePath))
				.filter(
					(value, index, self) =>
						value != null && self.indexOf(value) === index,
				)
		: undefined;
};

export const defaultComputeSource = (
	{ externalValues, values, valuePath }: DefaultComputeSource,
	data: Items,
) => {
	if (externalValues) {
		return externalValues;
	}

	if (typeof values === 'function') {
		return values;
	}

	if (valuePath !== undefined) {
		return valuesFrom(data, valuePath);
	}

	return undefined;
};

const isObject = (value: unknown): value is object =>
		typeof value === 'object' && value !== null,
	/**
	 * Copy-on-write along `parts`: each container on the chain is cloned once, so
	 * `item` is never written to. Missing containers stay missing — `set` on the
	 * copy then no-ops exactly as it would on the original.
	 */
	copyAlong = (item: Item, parts: readonly string[]): Item => {
		const root: Item = Object.assign({}, item);
		let source: object = item,
			target: object = root;
		for (const part of parts) {
			const child: unknown = Reflect.get(source, part);
			if (!isObject(child)) {
				break;
			}
			const copy: object = Array.isArray(child)
				? child.slice()
				: Object.assign({}, child);
			Reflect.set(target, part, copy);
			source = child;
			target = copy;
		}
		return root;
	};

export const onItemChange = (
	host: HTMLElement,
	column: Column,
	item: Item,
	value: unknown,
): Item => {
	const { valuePath } = column,
		oldValue = valuePath !== undefined ? get(item, valuePath) : undefined;

	if (value === oldValue) {
		return item;
	}

	// The caller's item must stay immutable: the change lands on a copy and is
	// announced as `newItem`, with `item` kept as the old reference for diffing.
	let newItem = item;
	if (valuePath !== undefined) {
		newItem = copyAlong(item, split(valuePath).slice(0, -1));
		set(newItem, valuePath, value);
	}

	const change = {
		item,
		newItem,
		valuePath,
		value,
		oldValue,
		column: column[columnSymbol],
	};

	host.dispatchEvent(
		new CustomEvent('column-item-changed', {
			bubbles: true,
			composed: true,
			detail: change,
		}),
	);

	return newItem;
};
