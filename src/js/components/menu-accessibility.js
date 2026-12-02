/**
 * Keep the responsive navigation state exposed to assistive technology.
 *
 * @return {void}
 */
const initialiseMenuAccessibility = () => {
	const button = document.querySelector(
		'.wp-block-navigation__responsive-container-open'
	);

	if ( ! button ) {
		return;
	}

	const menu = button
		.closest( '.wp-block-navigation' )
		?.querySelector( '.wp-block-navigation__responsive-container' );

	if ( ! menu ) {
		return;
	}

	const sync = () => {
		button.setAttribute(
			'aria-expanded',
			String( menu.classList.contains( 'is-menu-open' ) )
		);
	};

	sync();
	new window.MutationObserver( sync ).observe( menu, {
		attributes: true,
		attributeFilter: [ 'class' ],
	} );
};

if ( document.readyState === 'loading' ) {
	document.addEventListener(
		'DOMContentLoaded',
		initialiseMenuAccessibility,
		{ once: true }
	);
} else {
	initialiseMenuAccessibility();
}
