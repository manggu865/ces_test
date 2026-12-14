/* mobile gnb offcanvas */
(function($) {
	"use strict";
	/*var cfg = {		
		defAnimation   : "fadeInUp",    // default css animation		
		scrollDuration : 800,           // smoothscroll duration
		statsDuration  : 4000           // stats animation duration
	},	
	$WIN = $(window);*/

	/* OffCanvas Menu */
   var ssOffCanvas = function() {
	       var menuTrigger = $('#menu_trigger'),
	       nav             = $('#gnb'),
	       closeButton     = nav.find('.close_btn'),
	       siteBody        = $('body'),
	       mainContents    = $('section, footer');

		// open-close menu by clicking on the menu icon
		menuTrigger.on('click', function(e){
			e.preventDefault();
			menuTrigger.toggleClass('is-clicked');
			siteBody.toggleClass('menu_open');
		});
		// close menu by clicking the close button
		closeButton.on('click', function(e){
			e.preventDefault();
			menuTrigger.trigger('click');	
		});
		/* close menu clicking outside the menu itself
		siteBody.on('click', function(e){		
			if( !$(e.target).is('#navigation, #menu_trigger, #menu_trigger span') ) {
				menuTrigger.removeClass('is-clicked');
				siteBody.removeClass('menu_open');
			}
		});*/
   };
   
  /* Initialize */
	(function ssInit() {
		ssOffCanvas();
	})();
})(jQuery);