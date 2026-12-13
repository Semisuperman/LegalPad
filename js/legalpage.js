
class LegalPage {
	constructor({ settings, random }) {
		this.DEBUG = false;

		this.settings = settings;
		this.random = random;
		this.points = [];


		// caluclated page features

		this.diagonalLimit = this.settings.gridSize + 2;
		if ( this.settings.gridSize % 2 == 0 ) {
			this.diagonalLimit = this.settings.gridSize + 1;
		}
		this.gridWidth = this.settings.gridSize * this.settings.lineHeight;

		// number of lines across and down the page
		let linesAcross = Math.floor( ( this.settings.pageWidth - this.settings.leftMargin ) / this.settings.lineHeight );
		let linesDown = Math.floor( ( this.settings.pageHeight - this.settings.topMargin ) / this.settings.lineHeight );

		// number of panels across
		this.gridsAcross = Math.floor( linesAcross / this.settings.gridSize );

		// number of panels down
		this.gridsDown = Math.floor( linesDown / this.settings.gridSize );

		// lines to skip at the top of the page so there is an even gap top and bottom
		this.topPaddingLines = Math.ceil( ( linesDown % this.settings.gridSize ) / 2);

		// lines to skip at the left of the page so there is an even gap left and right (excluding the margin)
		this.leftPaddingLines = Math.floor( ( linesAcross % this.settings.gridSize ) / 2);

		this.randomisePoints();
	}

	getLineHeight() { 
		return ( this.settings.lineHeight * this.settings.ratio );
	}

	randomisePoints() {

		// reset the points array
		this.points = [];
		for ( let i = 0; i <= this.gridsDown; i++ ) {
			this.points[i] = [];
			for ( let j = 0; j <= this.gridsAcross; j++ ) {
				let point = {
					gridX: j,
					gridY: i,
					topLeft: 0,
					topRight: 0,
					bottomRight: 0,
					bottomLeft: 0
				}
				this.points[i][j] = point;
			}
		}

		// add random features
		for (let n = 0; n < this.settings.gridDensity; n++ ) {

			// let i = Math.floor( this.random() * (this.settings.gridsDown + 1) );
			let i = Math.floor( this.random() * ( this.points.length ) );
			let j = Math.floor( this.random() * ( this.points[0].length ) );
			let arcs = Math.ceil( this.random() * ( this.settings.gridSize -1 ) );
			let position = Math.floor( this.random() * 4 );

			switch (position) {
				case 0:
					this.setTopLeft( i, j, arcs );
					break;
				case 1:
					this.setTopRight( i, j, arcs );
					break;
				case 2:
					this.setBottomRight( i, j, arcs );
					break;
				case 3:
					this.setBottomLeft( i, j, arcs );
					break;
			}
		}
	}

	setTopLeft( i, j, arcs ) {
		// console.log( "setTopLeft - i:", i, "j:", j, "arcs:", arcs );

		// check all the points around for a clash
		let changed = true;

		// is it already set
		if (i <= 0) {
			// console.log( message, " can't add topLeft on the left column" );
			changed = false;
		} else if (j <= 0) {
			// console.log( message, " can't add topLeft on the top row" );
			changed = false;
		} else if (this.points[i][j].topLeft != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.points[i][j-1].topRight + arcs > this.settings.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.points[i-1][j-1].bottomRight + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.points[i-1][j].bottomLeft + arcs > this.settings.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.points[i][j].topLeft = arcs;
		}

		return changed;
	}


	setTopRight( i, j, arcs ) {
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
		} else if (this.points[i][j].topRight != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.points[i][j+1].topLeft + arcs > this.settings.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.points[i-1][j+1].bottomLeft + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.points[i-1][j].bottomRight + arcs > this.settings.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.points[i][j].topRight = arcs;
		}

		return changed;
	}

	setBottomRight( i, j, arcs ) {
		// check all the points around for a clash
		let changed = true;

		// is it already set
		if (i >= this.gridsDown-2) {
			//console.log( message, " can't add on the bottom row" );
			changed = false;
		} else if (j >= this.gridsAcross-2) {
			//console.log( message, " can't add on the right column" );
			changed = false;
		} else if (this.points[i][j].bottomRight != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.points[i][j+1].bottomLeft + arcs > this.settings.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.points[i+1][j+1].topLeft + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.points[i+1][j].topRight + arcs > this.settings.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.points[i][j].bottomRight = arcs;
		}

		return changed;
	}

	setBottomLeft( i, j, arcs ) {
		// check all the points around for a clash
		let changed = true;

		// is it already set
		if (j <= 0) {
			// console.log( message, " can't add on the left column" );
			changed = false;
		} else if (i >= this.gridsDown-1) {
			// console.log( message, " can't add on the bottom row" );
			changed = false;
		} else if (this.points[i][j].bottomLeft != 0) {
			// console.log( message, " value is already set for this point" );
			changed = false;
		} else if (this.points[i][j-1].bottomRight + arcs > this.settings.gridSize) {
			// console.log( message, " horizontal clash" );
			changed = false;
		} else if (this.points[i+1][j-1].topRight + arcs > this.diagonalLimit) {
			// console.log( message, " diagonal clash" );
			changed = false;
		} else if (this.points[i+1][j].topLeft + arcs > this.settings.gridSize) {
			// console.log( message, " vertical clash" );
			changed = false;
		}

		if (changed) {
			this.points[i][j].bottomLeft = arcs;
		}

		return changed;
	}

	
	// grid is anchored to the where the first line meets the left margin
	// index 0 will often be negative (off the page)
	getGridLocationX( xIndex ) {
		// number of grids within the margin
		let gridXStartLocation = this.settings.leftMargin + ( this.leftPaddingLines * this.settings.lineHeight );
		return Math.floor( gridXStartLocation  + xIndex * this.gridWidth );
	}

	// grid is anchored to the where the first line
	getGridLocationY( yIndex ) {
		let gridYStartLocation = this.settings.topMargin + ( this.topPaddingLines * this.settings.lineHeight );
		return ( gridYStartLocation + ( yIndex * this.gridWidth ) );
	}

	// draw the page
	drawPage( xOffset, yOffset, r ) {

		// set the canvas size (in case it has changed)
		// resizeCanvas( this.getPageDrawWidth() * this.layoutAcross, this.getPageDrawHeight() * this.layoutDown );

		// plain page
		this.drawPointsPass1( xOffset, yOffset, r );
		// circle background
		this.drawPointsPass2( xOffset, yOffset, r );
		// circle lines
		this.drawPointsPass3( xOffset, yOffset, r );

		// this.DrawWaterMarks();

	}

	// Pass1 - draw a plain page
	drawPointsPass1( xOffset, yOffset, r ) {
		
		let right = xOffset + this.settings.pageWidth;
		let bottom = yOffset + this.settings.pageHeight;
		
		// draw horizontal lines
		stroke( this.settings.lineColour );
		strokeWeight( this.settings.lineWeight * r );
		
		for (let y = (yOffset + this.settings.topMargin); y < bottom; y += this.settings.lineHeight ) {
			line( xOffset * r, y * r, right * r, y * r );
		}
		
		// draw left margin
		stroke( this.settings.marginColour );
		strokeWeight( this.settings.marginWeight * r );
		// margin is full height
		let xMargin = xOffset + this.settings.leftMargin - 1;
		line( xMargin * r, yOffset * r, xMargin * r, bottom * r );
	}

	// Pass2 - draw out the back ground of the circles
	drawPointsPass2( xOffset, yOffset, r ) {

		let lineHeight = this.settings.lineHeight;

		for ( let i = 0; i < this.points.length; i++ ) {
			for ( let j = 0; j < this.points[i].length; j++ ) {
				// console.log( "drawPointsPass2", i, j ); 
				let point = this.points[i][j];

				let x = xOffset + this.getGridLocationX( point.gridX );
				let y = yOffset + this.getGridLocationY( point.gridY );

				// draw the background of the arch
				fill( this.settings.backgroundColour );
				noStroke();

				// halfLineWeight : used so we don't draw over the lines
				let hlw = (this.settings.lineWeight / 2);

				// top left
				if ( point.topLeft > 0 ) {
					let tlWidth = 2 * point.topLeft * lineHeight - hlw;
					arc( (x - hlw) * r, (y - hlw) * r, tlWidth * r, tlWidth * r, PI, PI + HALF_PI, PIE );
				}

				// top right
				if ( point.topRight > 0 ) {
					let trWidth = 2 * point.topRight * lineHeight - hlw;
					arc( (x + hlw) * r, (y - hlw) * r, trWidth * r, trWidth * r, PI + HALF_PI, TWO_PI,  PIE );
				}

				// bottom right
				if ( point.bottomRight > 0 ) {
					let brWidth = 2 * point.bottomRight * lineHeight - hlw;
					arc( (x + hlw) * r, (y + hlw) * r, brWidth * r, brWidth * r, TWO_PI, TWO_PI + HALF_PI, PIE );
				}

				// bottom left
				if ( point.bottomLeft > 0 ) {
					let blWidth = 2 * point.bottomLeft * lineHeight - hlw;
					arc( (x - hlw) * r, (y + hlw) * r, blWidth * r, blWidth * r, TWO_PI + HALF_PI, PI, PIE );
				}

				for (let c = this.settings.gridSize; c > 0; c--) {

					let width = 2 * c * lineHeight;

					// remove any unneeded lines

					// draw the outline
					noFill();
					stroke( this.settings.backgroundColour );
					strokeCap(SQUARE);
					strokeWeight( (this.settings.lineWeight * 3) * r );

					let removeLeft = false;
					let x1 = x - (width/2) + hlw;
					let x2 = x - (width/2) + lineHeight - hlw;
					// if a circle is by itself horizontal lines
					if (c == 1 && (point.topLeft == 1 || point.bottomLeft == 1)) {
						removeLeft = true;
					}

					if (c <= point.topLeft) {
						if (c <= point.bottomLeft) {
							removeLeft = true;
						}

						// if the previous point has arcs bottomLeft that matches the remove the line
						let prevInvers = this.settings.gridSize - this.points[i][j-1].bottomRight;
						if( prevInvers < c ) {
							removeLeft = true;
						}
					}
					if (removeLeft) {
						line(x1 * r, y * r, x2 * r, y * r);
					}

					let removeRight = false;
					x1 = x + (width/2) + hlw;
					x2 = x + (width/2) + lineHeight - hlw;
					// if a circle is by itself horizontal lines
					if (c == 1 && (point.topRight == 1 || point.bottomRight == 1)) {
						removeRight = true;
					}

					if (c <= point.topRight) {

						if (c <= point.bottomRight) {
							removeRight = true;
						}

						// if the next point has a circle that matches the remove the line
						let nextInvers = this.settings.gridSize - this.points[i][j+1].bottomLeft;
						if(nextInvers < c) {
							removeRight = true;
						}
					}

					if (removeRight) {
						line( x1 * r, y * r, x2 * r, y * r );
					}
				}
			}
		}
	}

	// Pass3 - draw lines for circles
	drawPointsPass3( xOffset, yOffset, r ) {

		let lineHeight = this.settings.lineHeight;

		for ( let i = 0; i < this.points.length; i++ ) {
			for ( let j = 0; j < this.points[i].length; j++ ) {
				let point = this.points[i][j];

				let x = xOffset + this.getGridLocationX( point.gridX );
				let y = yOffset + this.getGridLocationY( point.gridY );

				for (let c = this.settings.gridSize; c > 0; c--) {

					let width = 2 * c * lineHeight;

					// draw the outline
					noFill();
					stroke( this.settings.lineColour );
					strokeCap(SQUARE);
					strokeWeight( this.settings.lineWeight * r );
					if (c <= point.topLeft) {
						arc( x * r, y * r, width * r, width * r, PI, PI + HALF_PI );
					}
					if (c <= point.topRight) {
						arc( x * r, y * r, width * r, width * r, PI + HALF_PI, TWO_PI );
					}
					if (c <= point.bottomRight) {
						arc( x * r, y * r, width * r, width * r, TWO_PI, TWO_PI + HALF_PI);
					}
					if (c <= point.bottomLeft) {
						arc( x * r, y * r, width * r, width * r, TWO_PI + HALF_PI, PI );
					}
				}
			}
		}
	}

	drawWaterMarks () {

		let left = GetPageLeft( p );
		let right = left + this.GetPageDrawWidth();
		let top = GetPageTop( p );
		let bottom = top + this.GetPageDrawHeight();

		for ( let i = 0; i < this.points.length; i++ ) {
			for ( let j = 0; j < this.points[i].length; j++ ) {
				// if ( (i+j) % this.gridSize-1 != 1 ) { continue; }

				let point = this.points[i][j];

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

	saveLegalPage() {
		let filename = `legalpad_${page.seed}_${(new Date()).toISOString()}.jpg`;
		saveCanvas(filename);
	}

}
