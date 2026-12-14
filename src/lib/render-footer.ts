import '@neovici/cosmoz-dropdown';
import { download01Icon } from '@neovici/cosmoz-icons/untitled';
import { t } from 'i18next';
import { html } from 'lit-html';
import { when } from 'lit-html/directives/when.js';
import { saveAsCsvAction, type CsvColumn } from './save-as-csv-action';
import { saveAsXlsxAction, type XlsxColumn } from './save-as-xlsx-action';
import type { Column, Item } from './types';
import { All, type TAll } from './utils';

interface RenderFooterParams {
	columns: Column[];
	selectedItems: Item[] | TAll;
	setSelectedItems: (
		items: Item[] | TAll | ((prev: Item[] | TAll) => Item[] | TAll),
	) => void;
	csvFilename?: string;
	xlsxFilename?: string;
	xlsxSheetname?: string;
	topPlacement?: string;
	maxToolbarItems?: number;
	enableSelectAll?: boolean;
	allSelected: boolean;
	allItemsCount?: number;
}

export const renderFooter = ({
	columns,
	selectedItems,
	setSelectedItems,
	csvFilename,
	xlsxFilename,
	xlsxSheetname,
	topPlacement,
	maxToolbarItems,
	enableSelectAll,
	allSelected,
	allItemsCount,
}: RenderFooterParams) => {
	const isAllSelected = selectedItems === All;
	const hasSelection = isAllSelected || selectedItems.length > 0;
	const showSelectAllItems =
		selectedItems !== All && enableSelectAll && allSelected;
	const renderExportMenu = (items: Item[]) => {
		return html`<cosmoz-dropdown-menu
			part="extra"
			slot="extra"
			.placement=${topPlacement}
		>
			${download01Icon({ slot: 'button' })}
			<cosmoz-button
				variant="tertiary"
				@click=${() =>
					saveAsCsvAction(columns as CsvColumn[], items, csvFilename!)}
			>
				${t('Save selected items as CSV')}
			</cosmoz-button>
			<cosmoz-button
				variant="tertiary"
				@click=${() =>
					saveAsXlsxAction(
						columns as XlsxColumn[],
						items,
						xlsxFilename!,
						xlsxSheetname!,
					)}
			>
				${t('Save selected items as XLSX')}
			</cosmoz-button>
			<slot name="download-menu"></slot
		></cosmoz-dropdown-menu>`;
	};
	const allLabel = when(
		isAllSelected,
		() =>
			allItemsCount !== undefined
				? t('All {count} items selected', { count: allItemsCount })
				: t('All items selected'),
		() =>
			t('{count} selected item', {
				count: selectedItems === All ? 0 : selectedItems.length,
			}),
	);

	return html`<cosmoz-bottom-bar
		id="bottomBar"
		?active=${hasSelection}
		.maxToolbarItems=${maxToolbarItems}
		part="bottomBar"
		exportparts="bar: bottomBar-bar, info: bottomBar-info, buttons: bottomBar-buttons"
	>
		<slot name="info" slot="info">
			${allLabel}
			${when(
				showSelectAllItems,
				() =>
					html`&nbsp;<span
							part="select-all-items"
							class="selectAllItems"
							role="button"
							tabindex="0"
							style="cursor: pointer; color: var(--cz-color-text-brand);"
							@click=${() => setSelectedItems(All)}
						>
							${t('Select all items')}
						</span>`,
			)}
		</slot>
		<slot name="actions" id="actions"></slot>
		<slot name="bottom-bar-toolbar" slot="bottom-bar-toolbar"></slot>
		<slot name="bottom-bar-menu" slot="bottom-bar-menu"></slot>
		${when(selectedItems !== All, () =>
			renderExportMenu(selectedItems as Item[]),
		)}
	</cosmoz-bottom-bar>`;
};
