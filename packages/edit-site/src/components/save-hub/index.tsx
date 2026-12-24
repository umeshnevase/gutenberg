import { useSelect } from '@wordpress/data';
import { Stack } from '@wordpress/ui';
import { store as coreStore } from '@wordpress/core-data';
import { check } from '@wordpress/icons';
import { DEFAULT_THEME_SETTINGS, ThemeProvider } from '@wordpress/theme';
import SaveButton from '../save-button';
import { isPreviewingTheme } from '../../utils/is-previewing-theme';

/*
 * A primary button takes its colors from the light content background rather
 * than the sidebar's, so its fill and white label match the rest of wp-admin.
 */
const PRIMARY_BUTTON_COLOR = {
	background: DEFAULT_THEME_SETTINGS.color.background,
};

export default function SaveHub() {
	const { isDisabled, isSaving } = useSelect( ( select ) => {
		const { __experimentalGetDirtyEntityRecords, isSavingEntityRecord } =
			select( coreStore );
		const dirtyEntityRecords = __experimentalGetDirtyEntityRecords();
		const _isSaving = dirtyEntityRecords.some( ( record ) =>
			isSavingEntityRecord( record.kind, record.name, record.key )
		);
		return {
			isSaving: _isSaving,
			isDisabled:
				_isSaving ||
				( ! dirtyEntityRecords.length && ! isPreviewingTheme() ),
		};
	}, [] );
	const isPrimary = ! isDisabled || isSaving;
	return (
		<Stack className="edit-site-save-hub" gap="lg">
			{ /* The other states keep the sidebar colors. */ }
			<ThemeProvider color={ isPrimary ? PRIMARY_BUTTON_COLOR : {} }>
				<SaveButton
					className="edit-site-save-hub__button"
					variant={ isPrimary ? 'primary' : null }
					showTooltip={ false }
					icon={ isPrimary ? null : check }
					showReviewMessage
					__next40pxDefaultSize
				/>
			</ThemeProvider>
		</Stack>
	);
}
