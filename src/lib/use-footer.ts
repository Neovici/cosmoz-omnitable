import type { Item } from './types';
import { type TSelection } from './utils';

interface FooterHost extends HTMLElement {
	csvFilename?: string;
	xlsxFilename?: string;
	xlsxSheetname?: string;
	topPlacement?: string;
	maxToolbarItems?: number | string;
	allItemsCount?: number;
}

interface UseFooterParams {
	host: FooterHost;
	selectedItems: TSelection<Item>;
	allSelected: boolean;
	setSelectedItems: (
		items: TSelection<Item> | ((prev: TSelection<Item>) => TSelection<Item>),
	) => void;
	enableSelectAll: boolean;
	allItemsCount?: number;
	[key: string]: unknown;
}

/** A number, or undefined so the bottom bar keeps its default (an attribute arrives as a string). */
const toCount = (value?: number | string | null) => {
	const count = value == null || value === '' ? NaN : Number(value);
	return Number.isFinite(count) ? count : undefined;
};

export const useFooter = ({ host, ...rest }: UseFooterParams) => {
	const {
		csvFilename = 'omnitable.csv',
		xlsxFilename = 'omnitable.xlsx',
		xlsxSheetname = 'Omnitable',
		topPlacement = 'top-end',
		maxToolbarItems,
	} = host;

	return {
		csvFilename,
		xlsxFilename,
		xlsxSheetname,
		topPlacement,
		maxToolbarItems: toCount(maxToolbarItems),
		...rest,
	};
};
