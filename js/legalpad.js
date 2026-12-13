/*
	LegalPad 
	class to manage multiple legal pages

*/

class LegalPad {
	DEBUG = false;
	somePages= [];
	pageCount = 1;
	seed = 123456789;
	pageSettings = {
		// page settings
		backgroundColour: color( 253, 243, 182 ),
		pageWidth: 595,
		pageHeight: 842,

		// line details
		lineHeight: 20,
		lineWeight: 0.3,
		lineColour: color( 144, 183, 224 ),

		// margin details
		leftMargin: 50,
		marginWeight: 0.3,
		marginColour: color( 227, 154, 171 ),

		// top margin
		topMargin: 52,

		// the number of lines per grid
		gridSize: 4,
		gridDensity: 100,

		ratio: 1
	};
	// A3: { width: 842, height: 1190, },
	// A6: { width: 595, height: 210, },
	paperSize = 'A4';
	paperSizes = {
		A4: { width: 595, height: 842, },
		A5: { width: 421, height: 595, },
		Legal: { width: 612, height: 1008, },
	};
	layout = '1x1'; 
	layoutAcross = 1;
	layoutDown = 1;
	// '4x2': {across: 4, down: 2 }
	layouts = {
		'1x1': {across: 1, down: 1 },
		'2x1': {across: 2, down: 1 },
		'2x2': {across: 2, down: 2 },
	};

	constructor() {
		// new random seed 
		this.newRandomSeed();
	}

	// set the page size, recalculate features and redraw
	newLegalPad() {
		this.rand = mulberry32( this.seed );

		// clear pages and re add
		this.somePages = [];
		for ( let p = 0; p < this.pageCount; p++ ) {
			this.somePages.push( new LegalPage({
				settings: this.pageSettings,
				random: this.rand,
			}));
		}

		this.drawLegalPad();
	}

	drawLegalPad() {
		// reset the canvas size
		resizeCanvas( 
			(this.pageSettings.pageWidth * this.layoutAcross * this.pageSettings.ratio), 
			(this.pageSettings.pageHeight * this.layoutDown * this.pageSettings.ratio)
		);
		// overdraw clean background
		background( this.pageSettings.backgroundColour );
		
		for ( let p = 0; p < this.somePages.length; p++ ) {
			let xOffset = ( p % this.layoutAcross ) * this.pageSettings.pageWidth;
			let yOffset = ( Math.floor( p / this.layoutAcross ) ) * this.pageSettings.pageHeight;
			this.somePages[p].drawPage( xOffset, yOffset, this.pageSettings.ratio );
		}

		// cut and fold indicators
		let r = this.pageSettings.ratio;
		strokeWeight( (this.pageSettings.lineWeight / 2)*r );
		stroke( this.pageSettings.lineColour );
		let pageHeight = this.pageSettings.pageHeight ;
		let pageWidth = this.pageSettings.pageWidth;
		let cutLine = 10 ;
		for ( let a = 0; a <= this.layoutAcross; a++ ) {
			let x =  pageWidth * a;
			for ( let d = 0; d <= this.layoutDown; d++ ) {
				let y = pageHeight * d;
				// horizontal
				line( x*r, y*r, (x+cutLine)*r, y*r );
				line( (x+pageWidth)*r, y*r, (x+pageWidth-cutLine)*r, y*r );
				// vertical
				line( x*r, y*r, x*r, (y+cutLine)*r );
				line( x*r, (y+pageHeight)*r, x*r, (y+pageHeight-cutLine)*r );
			}
		}
	}
	
	// set the page size, recalculate features and redraw
	setPaperSize( paperSize ) {
		if ( this.paperSizes[paperSize] ) {
			if ( paperSize != this.paperSize ) {
				this.paperSize = paperSize;
				this.pageSettings.pageWidth = this.paperSizes[paperSize].width;
				this.pageSettings.pageHeight = this.paperSizes[paperSize].height;
				
				this.newLegalPad();
			}
		} else {
			//error
			console.log("ERROR - SetPaperSize Invalid paperSize: " + paperSize);
		}
	}

	// set the page layout
	setLayout( layout ) {
		if ( this.layouts[layout]) {
			if ( layout != this.layout ) {
				this.layout = layout;
				this.layoutAcross = this.layouts[layout].across;
				this.layoutDown = this.layouts[layout].down;
				this.pageCount = this.layoutAcross * this.layoutDown;
				
				this.newLegalPad();
			}
		} else {
			//error
			console.log("ERROR - SetLayout Invalid layout: " + layout);
		}
	}

	setRatio( ratio ) {
		this.pageSettings.ratio = ratio;
		this.somePages.forEach(page => {
			page.settings.ratio = ratio;
		});
		
		this.drawLegalPad();
	}
	newRandomSeed() {
		this.seed = Math.floor(Math.random() * 1000000000);
		this.newLegalPad();
	}
	getSeed() {
		return this.seed;
	}

	getPageHeight() {
		return this.pageSettings.pageHeight;
	}
	getPageDrawHeight() {
		return this.pageSettings.pageHeight * this.pageSettings.ratio;
	}
	getPageWidth() {
		return this.pageSettings.pageWidth;
	}
	getPageDrawWidth() {
		return this.pageSettings.pageWidth * this.pageSettings.ratio;
	}
	getPageLeft( p ) {
		return ( p % this.layoutAcross ) * this.getPageDrawWidth();
	}
	getPageTop( p ) {
		return ( Math.floor(p / this.layoutAcross) ) * this.getPageDrawHeight();
	}

	setPageColour( colour ) {
		this.pageSettings.backgroundColour = colour;
		this.somePages.forEach(page => {
			page.settings.backgroundColour = colour;
		});
		
		this.drawLegalPad();
	}
	getPageColourAsArray() {
		return this.colourToArray( this.pageSettings.backgroundColour );
	}

	setGridSize( gridSize ) {
		if ( gridSize != this.pageSettings.gridSize ) {
			this.pageSettings.gridSize = gridSize;
			
			this.newLegalPad();
		}
	}
	setGridDensity( gridDensity ) {
		this.somePages.forEach(page => {
			page.settings.gridDensity = gridDensity;
		});
		this.pageSettings.gridDensity = gridDensity;

		this.newLegalPad();
	}
	setLineWeight( lineWeight ) {
		this.somePages.forEach(page => {
			page.settings.lineWeight = lineWeight;
		});
		this.pageSettings.lineWeight = lineWeight;

		this.drawLegalPad();
	}
	setLineHeight( lineHeight ) {
		if ( lineHeight != this.pageSettings.lineHeight ) {
			this.pageSettings.lineHeight = lineHeight;
			
			this.newLegalPad();
		}
	}
	/* getLineHeight() {
		return ( this.pageSettings.lineHeight * this.pageSettings.ratio );
	} */
	setLineColour( colour ) {
		this.somePages.forEach(page => {
			page.settings.lineColour = colour;
		});
		this.pageSettings.lineColour = colour;

		this.drawLegalPad();
	}
	getLineColourAsArray() { 
		return this.colourToArray( this.pageSettings.lineColour );
	}

	colourToArray( c ) {
		return [red(c)/255, green(c)/255, blue(c)/255, alpha(c)/255];
	}

	setTopMargin( topMargin ) {
		if ( topMargin != this.pageSettings.topMargin ) {
			this.pageSettings.topMargin = topMargin;
			
			this.newLegalPad(); 
		}
	}
	// getTopMargin() { return ( this.pageSettings.topMargin * this.ratio ); }

	setLeftMargin( leftMargin ) {
		if ( leftMargin != this.pageSettings.leftMargin ) {
			this.pageSettings.leftMargin = leftMargin;
			
			this.newLegalPad();
		}
	}
	setMarginWeight( marginWeight ) {
		this.somePages.forEach(page => {
			page.settings.marginWeight = marginWeight;
		});
		this.pageSettings.marginWeight = marginWeight; 

		this.drawLegalPad();
	}
	// getLeftMargin() { return ( this.leftMargin * this.ratio ); }
	// getMarginWeight() { return ( this.marginWeight * this.ratio ); }

	// getLineWeight() { return ( this.lineWeight * this.ratio ); }

	setMarginColour( colour ) { 
		this.somePages.forEach(page => {
			page.settings.marginColour = colour;
		});
		this.pageSettings.marginColour = colour; 

		this.drawLegalPad();
	}
	getMarginColourAsArray() { return this.colourToArray( this.pageSettings.marginColour ); }

	// getGridWidth() { return ( this.getLineHeight() * this.gridSize ); }

	// getMaxGridX() { return ( this.getLeftMargin() ); }

	// grid is anchored to the where the first line meets the left margin
	// index 0 will often be negative (off the page)
	/* getGridLocationX( xIndex ) {
		// number of grids within the margin
		let gridXStartLocation = this.getLeftMargin() + ( this.leftMarginLines * this.getLineHeight() );
		return Math.floor( gridXStartLocation  + xIndex * this.getGridWidth() );
	} */

	// grid is anchored to the where the first line
	/* getGridLocationY( yIndex ) {
		let gridYStartLocation = this.getTopMargin() + ( this.topMarginLines * this.getLineHeight() );
		return ( gridYStartLocation + ( yIndex * this.getGridWidth() ) );
	} */

	
/* 
	recalculatePageFeatures() {
		this.recalculate = false

		// number of lines across and down the page
		let linesAcross = Math.floor( ( this.pageSettings.pageWidth - this.pageSettings.leftMargin ) / this.pageSettings.lineHeight );
		let linesDown = Math.floor( ( this.pageSettings.pageHeight - this.pageSettings.topMargin ) / this.pageSettings.lineHeight );

		// number of panels across
		this.pageSettings.gridsAcross = Math.floor( linesAcross / this.pageSettings.gridSize );

		// number of panels down
		this.pageSettings.gridsDown = Math.floor( linesDown / this.pageSettings.gridSize );

		// lines to skip at the top of the page so there is an even gap top and bottom
		this.pageSettings.topMarginLines = Math.ceil( (linesDown % this.pageSettings.gridSize) / 2);

		// lines to skip at the left of the page so there is an even gap left and right (excluding the margin)
		this.pageSettings.leftMarginLines = Math.floor( (linesAcross % this.pageSettings.gridSize) / 2); 
	}
*/
	saveLegalPage() {
		let filename = `legalpad_${this.seed}_${(new Date()).toISOString()}.jpg`;
		saveCanvas(filename);
	}


}