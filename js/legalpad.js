
class LegalPad {
	constructor() {
		this.DEBUG = false;
		this.ratio = 1;

		// page is a grid of points
		this.Points = [];

		// legal pad yellow
		this.SetPageColour( color( 253, 243, 182 ) );

		this.seed = this.NewRandomSeed();

		// line details
		this.lineHeight = 20;
		this.lineWeight = 0.3;
		this.SetLineColour( color( 144, 183, 224 ) );

		this.watermarkColour = color( 144, 183, 224, 75 );

		// margin details
		this.leftMargin = 50;
		this.marginWeight = this.lineWeight;
		this.SetMarginColour( color( 227, 154, 171 ) );

		// top margin
		this.topMargin = 52;

		// the number of lines per grid
		this.gridSize = 4;
		this.gridDensity = 100;

		// legal pad size in points
		this.paperSizes = {
			A3: { width: 842, height: 1190, },
			A4: { width: 595, height: 842, },
			A5: { width: 421, height: 595, },
			Legal: { width: 612, height: 1008, },
		};
		this.SetPaperSize( 'Legal' );

		this.layouts = {
			'1x1': {across: 1, down: 1 },
			'2x1': {across: 2, down: 1 },
			'2x2': {across: 2, down: 2 }
		}
		this.SetLayout( '1x1' );

		if (this.DEBUG) {
			this.SetPageColour( color( 0, 0, 0 ) );
			this.paperSize = 'A4';
			this.SetPaperSize( this.paperSize );
			this.lineWeight = 3
			this.ratio = 3;
			this.seed = 123456789;
		}

		this.recalculate = true;
	}

	// set the page size, recalculate features and redraw
	SetPaperSize(paperSize) {
		if ( this.paperSizes[paperSize] ) {
			if ( paperSize != this.paperSize ) {
				this.paperSize = paperSize;
				this.pageWidth = this.paperSizes[paperSize].width;
				this.pageHeight = this.paperSizes[paperSize].height;
				this.recalculate = true;
			}
		} else {
			//error
			console.log("ERROR - SetPaperSize Invalid paperSize: " + paperSize);
		}
	}

	// set the page layout
	SetLayout( layout ) {
		if ( this.layouts[layout]) {
			if ( layout != this.layout ) {
				this.layout = layout;
				this.layoutAcross = this.layouts[layout].across;
				this.layoutDown = this.layouts[layout].down;
				this.pageCount = this.layoutAcross * this.layoutDown;
				this.recalculate = true;
			}
		} else {
			//error
			console.log("ERROR - SetLayout Invalid layout: " + layout);
		}
	}

	NewRandomSeed() {
		this.seed = Math.floor(Math.random() * 1000000000);
		return this.seed;
	}
	GetSeed() {
		return this.seed;
	}

	ResetPoints() {
		this.Points = [];
		for ( let p = 0; p <= this.pageCount; p++ ) {
			this.Points[p] = [];
			for ( let i = 0; i <= this.gridsDown; i++ ) {
				this.Points[p][i] = [];
				for ( let j = 0; j <= this.gridsAcross; j++ ) {
					let point = {
						gridX: j,
						gridY: i,
						topLeft: 0,
						topRight: 0,
						bottomRight: 0,
						bottomLeft: 0
					}
					this.Points[p][i][j] = point;
					// console.log("i: " + i + " j: " + j);
				}
			}
		}
	}

	AddRandomPoints( p, num ) {

		for (let n = 0; n < num; n++ ) {

			let i = Math.floor( this.rand() * (this.gridsDown + 1) );
			let j = Math.floor( this.rand() * (this.gridsAcross + 1) );
			let arcs = Math.ceil( this.rand() * (this.gridSize) );
			let position = Math.floor( this.rand() * 4 );

			switch (position) {
				case 0:
					this.SetTopLeft( p, i, j, arcs );
					break;
				case 1:
					this.SetTopRight( p, i, j, arcs );
					break;
				case 2:
					this.SetBottomRight( p, i, j, arcs );
					break;
				case 3:
					this.SetBottomLeft( p, i, j, arcs );
					break;
			}
		}
	}

	SetTopLeft(p, i, j, arcs) {
		// let message = "SetTopLeft - i: " + i + " j: " + j + " arcs: " + arcs;
		// console.log( message );

		// check all the points around for a clash
		let changed = true;

		// is it already set
		if (arcs > this.gridSize) {
			// console.log( message, " arcs can't be larger than grid size" );
			changed = false;
		} else if (i <= 0) {
			// console.log( message, " can't add topLeft on the left column" );
			changed = false;
		} else if (j <= 0) {
			// console.log( message, " can't add topLeft on the top row" );
			changed = false;
		} else if (this.Points[p][i][j].topLeft != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.Points[p][i][j-1].topRight + arcs > this.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.Points[p][i-1][j-1].bottomRight + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.Points[p][i-1][j].bottomLeft + arcs > this.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.Points[p][i][j].topLeft = arcs;
		}

		return changed;
	}


	SetTopRight(p, i, j, arcs) {
		// let message = "SetTopRight - i: " + i + " j: " + j + " arcs: " + arcs;
		// console.log( message);

		// check all the points around for a clash
		let changed = true;

		// is it already set
		if (arcs > this.gridSize) {
			// console.log( message, " arcs can't be larger the grid size" );
			changed = false;
		} else if (i <= 0) {
			// console.log( message, " can't add on the top row" );
			changed = false;
		} else if (j >= this.gridsAcross) {
			// console.log( message, " can't add on the right column" );
			changed = false;
		} else if (this.Points[p][i][j].topRight != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.Points[p][i][j+1].topLeft + arcs > this.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.Points[p][i-1][j+1].bottomLeft + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.Points[p][i-1][j].bottomRight + arcs > this.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.Points[p][i][j].topRight = arcs;
		}

		return changed;
	}

	SetBottomRight(p, i, j, arcs) {
		// let message = "SetBottomRight - i: " + i + " j: " + j + " arcs: " + arcs;
		// console.log( message );

		// check all the points around for a clash
		let changed = true;

		// is it already set
		if (arcs > this.gridSize) {
			// console.log( message, " arcs can't be larger the grid size" );
			changed = false;
		} else if (i >= this.gridsDown) {
			// console.log( message, " can't add on the bottom row" );
			changed = false;
		} else if (j >= this.gridsAcross) {
			// console.log( message, " can't add on the right column" );
			changed = false;
		} else if (this.Points[p][i][j].bottomRight != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.Points[p][i][j+1].bottomLeft + arcs > this.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.Points[p][i+1][j+1].topLeft + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.Points[p][i+1][j].topRight + arcs > this.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.Points[p][i][j].bottomRight = arcs;
		}

		return changed;
	}

	SetBottomLeft(p, i, j, arcs) {
		// let message = "SetBottomLeft - i: " + i + " j: " + j + " arcs: " + arcs;
		// console.log( message);

		// check all the points around for a clash
		let changed = true;

		// is it already set
		if (arcs > this.gridSize) {
			//console.log( message, " arcs can't be larger the grid size" );
			changed = false;
		} else if (j <= 0) {
			// console.log( message, " can't add on the left column" );
			changed = false;
		} else if (i >= this.gridsDown) {
			// console.log( message, " can't add on the bottom row" );
			changed = false;
		} else if (this.Points[p][i][j].bottomLeft != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.Points[p][i][j-1].bottomRight + arcs > this.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.Points[p][i+1][j-1].topRight + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.Points[p][i+1][j].topLeft + arcs > this.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.Points[p][i][j].bottomLeft = arcs;
		}

		return changed;
	}

	GetPageHeight() {
		return this.pageHeight;
	}
	GetPageDrawHeight() {
		return this.pageHeight * this.ratio;
	}
	GetPageWidth() {
		return this.pageWidth;
	}
	GetPageDrawWidth() {
		return this.pageWidth * this.ratio;
	}
	GetPageLeft( p ) {
		return ( p % this.layoutAcross ) * this.GetPageDrawWidth();
	}
	GetPageTop( p ) {
		return ( Math.floor(p / this.layoutAcross) ) * this.GetPageDrawHeight();
	}

	SetPageColour( colour ) {
		this.backgroundColour = colour;
	}
	GetPageColourAsArray() {
		let c = this.backgroundColour;
		return [red(c)/255, green(c)/255, blue(c)/255, alpha(c)/255];
	}

	SetGridSize( gridSize ) {
		if ( gridSize != this.gridSize ) {
			this.gridSize = gridSize;
			this.recalculate = true
		}
	}
	SetLineHeight( lineHeight ) {
		if ( lineHeight != this.lineHeight ) {
			this.lineHeight = lineHeight;
			this.recalculate = true
		}
	}
	GetLineHeight() {
		return ( this.lineHeight * this.ratio );
	}
	SetLineColour( colour ) {
		this.lineColour = colour;
	}
	GetLineColourAsArray() { return this.ColorToArray( this.lineColour ); }

	ColorToArray( c ) {
		return [red(c)/255, green(c)/255, blue(c)/255, alpha(c)/255];
	}

	SetTopMargin( topMargin ) {
		if ( topMargin != this.topMargin ) {
			this.topMargin = topMargin;
			this.recalculate = true; 
		}
	}
	GetTopMargin() { return ( this.topMargin * this.ratio ); }

	SetLeftMargin( leftMargin ) {
		if ( leftMargin != this.leftMargin ) {
			this.leftMargin = leftMargin;
			this.recalculate = true; 
		}
	}
	GetLeftMargin() { return ( this.leftMargin * this.ratio ); }
	GetMarginWeight() { return ( this.marginWeight * this.ratio ); }

	GetLineWeight() { return ( this.lineWeight * this.ratio ); }

	SetMarginColour( colour ) { this.marginColour = colour; }
	GetMarginColourAsArray() { return this.ColorToArray( this.marginColour ); }

	GetGridWidth() {
		return ( this.GetLineHeight() * this.gridSize );
	}

	GetMaxGridX() {
		// let w = ( this.pageWidth - this.GetLeftMargin() )
		return ( this.GetLeftMargin() );
	}

	// grid is anchored to the where the first line meets the left margin
	// index 0 will often be negative (off the page)
	GetGridLocationX( xIndex ) {
		// number of grids within the margin
		let gridXStartLocation = this.GetLeftMargin() + ( this.leftMarginLines * this.GetLineHeight() );
		return Math.floor( gridXStartLocation  + xIndex * this.GetGridWidth() );
	}

	// grid is anchored to the where the first line
	GetGridLocationY( yIndex ) {
		let gridYStartLocation = this.GetTopMargin() + ( this.topMarginLines * this.GetLineHeight() );
		return ( gridYStartLocation + ( yIndex * this.GetGridWidth() ) );
	}

	// set the page size, recalculate features and redraw
	NewPage() {

		this.rand = mulberry32(this.seed);

		if (this.recalculate) {
			this.RecalculatePageFeatures();
		}

		this.ResetPoints();
		for ( let p = 0; p < this.pageCount; p++ ) {
			this.AddRandomPoints( p, this.gridDensity );
		}
		this.DrawPage();
	}

	RecalculatePageFeatures() {
		this.recalculate = false

		// number of lines across and down the page
		let linesAcross = Math.floor( ( this.pageWidth - this.leftMargin ) / this.lineHeight );
		let linesDown = Math.floor( ( this.pageHeight - this.topMargin ) / this.lineHeight );

		this.diagonalLimit = this.gridSize + 2;
		if (this.gridSize % 2 == 0) {
			this.diagonalLimit = this.gridSize + 1;
		}

		// number of panels across
		this.gridsAcross = Math.floor( linesAcross / this.gridSize );

		// number of panels down
		this.gridsDown = Math.floor( linesDown / this.gridSize );

		// lines to skip at the top of the page so there is an even gap top and bottom
		this.topMarginLines = Math.ceil( (linesDown % this.gridSize) / 2);

		// lines to skip at the left of the page so there is an even gap left and right (excluding the margin)
		this.leftMarginLines = Math.floor( (linesAcross % this.gridSize) / 2);
	}

	// draw the page
	DrawPage() {

		// set the canvas size (in case it has changed)
		resizeCanvas( this.GetPageDrawWidth() * this.layoutAcross, this.GetPageDrawHeight() * this.layoutDown );

		// plain page
		this.DrawPointsPass1();
		// circle background
		this.DrawPointsPass2();
		// circle lines
		this.DrawPointsPass3();

		// this.DrawWaterMarks();

	}

	// Pass1 - draw a plain page
	DrawPointsPass1() {
		// clear the page with a fresh background colour
		background( this.backgroundColour );

		for ( let p = 0; p < this.pageCount; p++ ) {
			let left = this.GetPageLeft( p );
			let right = left + this.GetPageDrawWidth();
			let top = this.GetPageTop( p );
			let bottom = top + this.GetPageDrawHeight();

			// draw horizontal lines
			stroke( this.lineColour );
			strokeWeight( 1 );
			
			// page cut lines
			let cutLine = 10 * this.ratio;
			if (this.layoutAcross > 1) {
				line( right, top, right, top+cutLine );
				line( right, bottom, right, bottom-cutLine );
				line( left, top, left, top+cutLine );
				line( left, bottom, left, bottom-cutLine );
			}
			if (this.layoutDown > 1) {
				line( left, top, left+cutLine, top );
				line( right, top, right-cutLine, top );
				line( left, bottom, left+cutLine, bottom );
				line( right, bottom, right-cutLine, bottom );
			}

			strokeWeight( this.GetLineWeight() );
			for (let y = top + this.GetTopMargin(); y < bottom; y += this.GetLineHeight() ) {
				line( left, y, right, y );
			}
			
			// draw left margin
			stroke( this.marginColour );
			strokeWeight( this.GetMarginWeight() );
			// margin is full height
			let xMargin = left + this.GetLeftMargin() - 1;
			line( xMargin, top, xMargin, bottom );
		}
	}

	// Pass2 - draw out the back ground of the circles
	DrawPointsPass2() {
		// add lines back in
		for ( let p = 0; p < this.pageCount; p++ ) {
			let left = this.GetPageLeft( p );
			//let right = left + this.GetPageDrawWidth();
			let top = this.GetPageTop( p );
			//let bottom = top + this.GetPageDrawHeight();

			for ( let i = 0; i < this.Points[p].length; i++ ) {
				for ( let j = 0; j < this.Points[p][i].length; j++ ) {
					let point = this.Points[p][i][j];

					let x = left + this.GetGridLocationX( point.gridX );
					let y = top + this.GetGridLocationY( point.gridY );

					// draw the background of the arch
					fill( this.backgroundColour );
					noStroke();

					// halfLineWeight : used so we don't draw over the lines
					let hlw = (this.GetLineWeight() / 2);

					// top left
					let tlWidth = 2 * point.topLeft * this.GetLineHeight() - hlw;
					arc( x - hlw, y - hlw, tlWidth, tlWidth, PI, PI + HALF_PI, PIE );

					// top right
					let trWidth = 2 * point.topRight * this.GetLineHeight() - hlw;
					arc( x + hlw, y - hlw, trWidth, trWidth, PI + HALF_PI, TWO_PI,  PIE );

					// bottom right
					let brWidth = 2 * point.bottomRight * this.GetLineHeight() - hlw;
					arc( x + hlw, y + hlw, brWidth, brWidth, TWO_PI, TWO_PI + HALF_PI, PIE );

					// bottom left
					let blWidth = 2 * point.bottomLeft * this.GetLineHeight() - hlw;
					arc( x - hlw, y + hlw, blWidth, blWidth, TWO_PI + HALF_PI, PI, PIE );

					for (let c = this.gridSize; c > 0; c--) {

						let width = 2 * c * this.GetLineHeight();

						// remove any unneeded lines

						// draw the outline
						noFill();
						stroke( this.backgroundColour );
						strokeCap(SQUARE);
						strokeWeight( this.GetLineWeight() * 3 );

						let removeLeft = false;
						let x1 = x - (width/2) + hlw;
						let x2 = x - (width/2) + this.GetLineHeight() - hlw;
						// if a circle is by itself horizontal lines
						if (c == 1 && (point.topLeft == 1 || point.bottomLeft == 1)) {
							removeLeft = true;
						}

						if (c <= point.topLeft) {
							if (c <= point.bottomLeft) {
								removeLeft = true;
							}

							// if the previous point has arcs bottomLeft that matches the remove the line
							let prevInvers = this.gridSize - this.Points[p][i][j-1].bottomRight;
							if( prevInvers < c ) {
								removeLeft = true;
							}
						}
						if (removeLeft) {
							line(x1, y, x2, y);

							if (this.DEBUG) {
								push();
								// yellow
								stroke( color(255, 255, 0) );
								strokeWeight( 1 );
								line(x1, y-20, x1, y+20);
								// pink
								stroke( color(255, 0, 255) );
								line(x2, y-20, x2, y+20);
								pop();
							}
						}

						let removeRight = false;
						x1 = x + (width/2) + hlw;
						x2 = x + (width/2) + this.GetLineHeight() - hlw;
						// if a circle is by itself horizontal lines
						if (c == 1 && (point.topRight == 1 || point.bottomRight == 1)) {
							removeRight = true;
						}

						if (c <= point.topRight) {

							if (c <= point.bottomRight) {
								removeRight = true;
							}

							// if the next point has a circle that matches the remove the line
							let nextInvers = this.gridSize - this.Points[p][i][j+1].bottomLeft;
							if(nextInvers < c) {
								removeRight = true;
							}
						}

						if (removeRight) {
							line(x1, y, x2, y);

							if (this.DEBUG) {
								push();
								// white
								stroke( color(255, 255, 255) );
								strokeWeight( 1 );
								line(x1, y-20, x1, y+20);
								// cyan
								stroke( color(0, 255, 255) );
								line(x2, y-20, x2, y+20);
								pop();
							}
						}
					}
				}
			}
		}
	}

	// Pass3 - draw lines for circles
	DrawPointsPass3() {
		// add lines back in
		for ( let p = 0; p < this.pageCount; p++ ) {
			let left = this.GetPageLeft( p );
			let right = left + this.GetPageDrawWidth();
			let top = this.GetPageTop( p );
			let bottom = top + this.GetPageDrawHeight();

			for ( let i = 0; i < this.Points[p].length; i++ ) {
				for ( let j = 0; j < this.Points[p][i].length; j++ ) {
					let point = this.Points[p][i][j];

					let x = left + this.GetGridLocationX( point.gridX );
					let y = top + this.GetGridLocationY( point.gridY );

					for (let c = this.gridSize; c > 0; c--) {

						let width = 2 * c * this.GetLineHeight();

						// draw the outline
						noFill();
						stroke( this.lineColour );
						strokeCap(SQUARE);
						strokeWeight( this.GetLineWeight() );
						if (c <= point.topLeft) {
							arc( x, y, width, width, PI, PI + HALF_PI );
						}
						if (c <= point.topRight) {
							arc( x, y, width, width, PI + HALF_PI, TWO_PI );
						}
						if (c <= point.bottomRight) {
							arc( x, y, width, width, TWO_PI, TWO_PI + HALF_PI);
						}
						if (c <= point.bottomLeft) {
							arc( x, y, width, width, TWO_PI + HALF_PI, PI );
						}

						if (this.DEBUG) {
							// debug: draw a cross at the centre of each point
							stroke( color(0, 255, 0) );
							strokeWeight( 1 );
							let size = 2 * this.ratio
							line(x - size, y - size, x + size, y + size);
							line(x - size, y + size, x + size, y - size);
						}
					}
				}
			}
		}
	}

	DrawWaterMarks () {

		for ( let p = 0; p < this.pageCount; p++ ) {
			let left = GetPageLeft( p );
			let right = left + this.GetPageDrawWidth();
			let top = GetPageTop( p );
			let bottom = top + this.GetPageDrawHeight();

			for ( let i = 0; i < this.Points[p].length; i++ ) {
				for ( let j = 0; j < this.Points[p][i].length; j++ ) {
					if ( (i+j) % this.gridSize-1 != 1 ) { continue; }

					let point = this.Points[p][i][j];

					/* if (j == 4) {
						console.log( "point i: " + i + " j: " + j );
						console.log( "   - topLeft: " + point.topLeft );
						console.log( "   - topRight: " + point.topRight );
						console.log( "   - bottomRight: " + point.bottomRight );
						console.log( "   - bottomLeft: " + point.bottomLeft );
					} */

					let x = this.GetGridLocationX( point.gridX );
					let y = this.GetGridLocationY( point.gridY );

					if (this.DEBUG) {
						push();

						textSize(30);
						fill( this.backgroundColour );
						stroke( this.watermarkColour );
						strokeWeight(1);

						textAlign( CENTER, CENTER );
						translate( x, y );
						rotate( radians(-45) );
						text( '@semisuperman', 0, 0 );

						pop();
					}
				}
			}
		}
	}

	SaveLegalPage() {
		let filename = `legalpad_${page.seed}_${(new Date()).toISOString()}.jpg`;
		saveCanvas(filename);
	}

}
