import type {
	RenderGroupParams as GroupedListGroupParams,
	RenderItemParams as GroupedListRowParams,
} from '../grouped-list/use-cosmoz-grouped-list';
import type { GroupItem } from '../grouped-list/utils';

export type LimitFunction = (a: number, b: number) => number | undefined;

export type Currency = string;

export type Rates = Partial<Record<Currency, number>> & Record<string, number>;

export interface Amount {
	amount: number;
	currency: Currency;
}

export type GetPath = string | (string | number)[];

export interface Column {
	valuePath?: GetPath;
	locale?: Currency;
	name?: string;
	title?: string;
	minWidth?: string;
	priority?: number;
	flex?: string;
	width?: string;
	sortOn?: GetPath;
	groupOn?: GetPath;
	noSort?: boolean;
	editable?: boolean;
	mini?: number | null;
	hidden?: boolean;
	disabled?: boolean;
	disabledFiltering?: boolean;
	cellClass?: string;
	headerCellClass?: string;
	align?: string;
	headerAlign?: string | null;
	renderCell?: (column: Column, data: ItemRenderData) => unknown;
	renderEditCell?: (
		column: Column,
		data: ItemRenderData,
		onItemChange: (value: unknown) => void,
	) => unknown;
	renderGroup?: <GroupType = Record<string, unknown>>(
		column: Column,
		data: GroupRenderData<GroupType>,
	) => unknown;
	renderMini?: (column: Column, data: ItemRenderData) => unknown;
	renderHeader?: (
		column: Column,
		data: HeaderRenderData,
		setState: (s: unknown) => void,
	) => unknown;
	cellTitleFn?: (column: Column, item: Item) => string;
	headerTitleFn?: (column: Column) => string | undefined;
	toXlsxValue?: (column: Column, item: Item) => unknown;
	getString?: (column: Column, item: Item) => unknown;
	getComparableValue?: (column: Column, item: Item) => unknown;
	serializeFilter?: (column: Column, filter: unknown) => unknown;
	deserializeFilter?: (column: Column, filter: unknown) => unknown;
	getFilterFn?: (
		column: Column,
		filter: unknown,
	) => ((item: Item) => boolean) | undefined;
	computeSource?: (column: Column, data: unknown) => unknown;
	values?: unknown[];
	noLocalFilter?: boolean;
	loading?: boolean;
	externalValues?: unknown;
	trueLabel?: string;
	falseLabel?: string;
	valueProperty?: string;
	textProperty?: string;
	emptyLabel?: string;
	emptyValue?: unknown;
	emptyProperty?: string;
	min?: number;
	max?: number;
	autoupdate?: boolean;
	maximumFractionDigits?: number | null;
	minimumFractionDigits?: number | null;
	currency?: string;
	rates?: Rates;
	autodetect?: boolean;
	ownerTree?: unknown;
	keyProperty?: string;
	[key: symbol]: unknown;
}

export interface NumberColumn extends Column {
	minimumFractionDigits?: number | null;
	maximumFractionDigits?: number | null;
}

export interface AmountColumn extends Column {
	rates?: Rates;
}

export type DateColumn = Column;

export interface ListColumn extends Column {
	textProperty?: string;
	valueProperty?: string;
	emptyLabel?: string;
	emptyValue?: unknown;
	emptyProperty?: string;
}

export interface Limit<T> {
	min: T;
	max: T;
}
export type AmountLimit = Limit<Amount>;

export type Item = object;

export type Items = Item[];

/** Item as handed to renderers; its visible position is read with `getItemIndex`. */
export type IndexedItem = Item;

/** Group as handed to renderers; its position among groups is `getItemIndex`. */
export type IndexedGroup = GroupItem<Item>;

export interface ItemRenderData {
	item: Item;
	selected?: boolean;
	expanded?: boolean;
	index?: number;
}

export interface GroupRenderData<GroupType = Record<string, unknown>> {
	item: Item;
	selected: boolean;
	folded: boolean;
	group: GroupType;
}

export interface HeaderRenderData {
	filter?: unknown;
	inputValue?: unknown;
	headerFocused?: boolean;
}

/**
 * Params of a row render. The values are the render contract and stay fresh;
 * rows keep their identity and refresh in place, so a renderer deriving state
 * from outside `params` must read that state live (see `HostRenderItem`).
 */
export interface ItemRenderParams extends GroupedListRowParams {
	columns: Column[];
	collapsedColumns: Column[];
	miniColumns: Column[];
	onItemClick: (event: Event) => void;
	onCheckboxChange: (event: Event) => void;
	onItemChange: (column: Column, item: Item) => (value: unknown) => Item;
	rowPartFn?: (item: Item, index: number) => string | undefined;
	groupOnColumn?: Column;
	dataIsValid: boolean;
	/** Set when the host has a `rowMenu`: opens it below the event's target, for a custom renderItem's own button. */
	onRowMenu?: (event: Event) => void;
	/** Set when the host has a `rowMenu`: opens it at the pointer. */
	onRowContextMenu?: (event: MouseEvent) => void;
}

export interface GroupRenderParams extends GroupedListGroupParams {
	columns: Column[];
	onCheckboxChange: (event: Event) => void;
	groupOnColumn?: Column;
	dataIsValid: boolean;
}

/**
 * Host-provided full row renderer — `index` is the position in the visible
 * data. The output IS the row (element-as-row); it must carry the row
 * contract or machinery breaks: `part="itemRow itemRow-${index}"`,
 * `.dataItem=${item}` + `.dataIndex` + `@click=${params.onItemClick}`
 * on the row element, and for selection a checkbox with
 * `.dataItem=${item}` / `@input=${params.onCheckboxChange}`.
 *
 * Rows no longer re-render as a side effect of selection or fold changes: state
 * derived from outside `params` must be read live, never captured. The `params`
 * values stay the render contract and stay fresh.
 */
export type HostRenderItem = (
	item: IndexedItem,
	index: number,
	params: ItemRenderParams,
) => unknown;

/** Host-provided full group-row renderer, set as the `renderGroup` property. */
export type HostRenderGroup = (
	group: IndexedGroup,
	index: number,
	params: GroupRenderParams,
) => unknown;
