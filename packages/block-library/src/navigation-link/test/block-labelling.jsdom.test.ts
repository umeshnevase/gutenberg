import { describe, expect, it } from 'vitest';
import { settings } from '..';
import type { NavigationLinkAttributes } from '../types';

// Widened so that the tests can also pass missing attributes and context.
const getLabel = settings!.label as (
	attributes: Partial< NavigationLinkAttributes > | null | undefined,
	options: { context?: string }
) => string | undefined;

describe( 'Navigation Link Block Labelling', () => {
	describe( 'appender context', () => {
		it( 'should return "Add page" for post-type with type "page"', () => {
			const attributes = {
				kind: 'post-type',
				type: 'page',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add page' );
		} );

		it( 'should return "Add post" for post-type with type "post"', () => {
			const attributes = {
				kind: 'post-type',
				type: 'post',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add post' );
		} );

		it( 'should return "Add category" for taxonomy with type "category"', () => {
			const attributes = {
				kind: 'taxonomy',
				type: 'category',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add category' );
		} );

		it( 'should return "Add post_tag" for taxonomy with type "post_tag"', () => {
			const attributes = {
				kind: 'taxonomy',
				type: 'post_tag',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add post_tag' );
		} );

		it( 'should return type even for unknown kind', () => {
			const attributes = {
				kind: 'unknown',
				type: 'something',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add something' );
		} );

		it( 'should return type when kind is missing', () => {
			const attributes = {
				type: 'page',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add page' );
		} );

		it( 'should return "Add link" when attributes are empty', () => {
			const attributes = {};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add link' );
		} );

		it( 'should return "Add link" when attributes are null', () => {
			const result = getLabel( null, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add link' );
		} );

		it( 'should return "Add link" when attributes are undefined', () => {
			const result = getLabel( undefined, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add link' );
		} );

		it( 'should handle custom post types', () => {
			const attributes = {
				kind: 'post-type',
				type: 'product',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add product' );
		} );

		it( 'should handle custom taxonomies', () => {
			const attributes = {
				kind: 'taxonomy',
				type: 'product_category',
			};

			const result = getLabel( attributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add product_category' );
		} );
	} );

	describe( 'other contexts', () => {
		it( 'should return label for list-view context', () => {
			const attributes = {
				label: 'Home Page',
			};

			const result = getLabel( attributes, {
				context: 'list-view',
			} );

			expect( result ).toBe( 'Home Page' );
		} );

		it( 'should return label for unknown context (backwards compatibility)', () => {
			const attributes = {
				label: 'My Link',
				kind: 'post-type',
				type: 'page',
			};

			const result = getLabel( attributes, {
				context: 'unknown',
			} );

			expect( result ).toBe( 'My Link' );
		} );

		it( 'should return label when no context is provided (backwards compatibility)', () => {
			const attributes = {
				label: 'My Link',
				kind: 'post-type',
				type: 'page',
			};

			const result = getLabel( attributes, {} );

			expect( result ).toBe( 'My Link' );
		} );

		it( 'should return undefined for unknown context when no label', () => {
			const attributes = {
				kind: 'post-type',
				type: 'page',
			};

			const result = getLabel( attributes, {
				context: 'unknown',
			} );

			expect( result ).toBeUndefined();
		} );
	} );

	describe( 'Navigation Block DEFAULT_BLOCK integration', () => {
		it( 'should work with Navigation block default block attributes', () => {
			// This simulates the DEFAULT_BLOCK from Navigation block constants
			const defaultBlockAttributes = {
				kind: 'post-type',
				type: 'page',
			};

			const result = getLabel( defaultBlockAttributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add page' );
		} );

		it( 'should work with Navigation block default block for posts', () => {
			const defaultBlockAttributes = {
				kind: 'post-type',
				type: 'post',
			};

			const result = getLabel( defaultBlockAttributes, {
				context: 'appender',
			} );

			expect( result ).toBe( 'Add post' );
		} );
	} );
} );
