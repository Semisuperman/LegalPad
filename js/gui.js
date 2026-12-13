

function setupGui() {

	// interface
	let gui = new UIL.Gui( {
		css: 'left:20px; top:20px;',
		background: '#000',
		w: 250
	} );

	gui.add( 'title', { name: 'LegalPad'} );
	gui.add( 'empty', { h:10 } );

	// the page settings
	let pageGroup = gui.add( 'group', { name:'Page', h:30, color:aLegalPad.pageSettings.backgroundColour } );
	pageGroup.add( 'list', { name:'Page Size', value:aLegalPad.paperSize, list:Object.keys( aLegalPad.paperSizes ), w:200, callback:changePaperSize});
	pageGroup.add( 'color', { name:'Page Colour', ctype:'html', value:aLegalPad.getPageColourAsArray(), callback:changePaperColour } );
	pageGroup.add( 'slide', { name:'Scale', value:aLegalPad.pageSettings.ratio, min:.2, max:5, step:0.1, callback:changeScale } );
	pageGroup.add( 'list', { name:'Layout', value:aLegalPad.layout, list:Object.keys( aLegalPad.layouts ), w:200, callback:changeLayout});
	pageGroup.add( 'empty', { h:10 } );

	// margin group
	let marginGroup = gui.add( 'group', { name:'Margins', h:30, color:aLegalPad.pageSettings.marginColour } );
	marginGroup.add( 'slide', { name:'Top Margin', value:aLegalPad.pageSettings.topMargin, min:0, max:100, step:1, callback:changeTopMargin } );
	marginGroup.add( 'empty', { h:5 } );
	marginGroup.add( 'slide', { name:'Margin Weight', value:aLegalPad.pageSettings.marginWeight, min:0.1, max:2, step:0.1, callback:changeMarginWeight } );
	marginGroup.add( 'slide', { name:'Left Margin', value:aLegalPad.pageSettings.leftMargin, min:0, max:100, step:1, callback:changeLeftMargin } );
	marginGroup.add( 'color', { name:'Margin Colour', ctype:'html', value:aLegalPad.getMarginColourAsArray(), callback:changeMarginColour } );
	marginGroup.add( 'empty', { h:10 } );

	// line group
	let lineGroup = gui.add( 'group', { name:'Line', h:30, color:aLegalPad.pageSettings.lineColour } );
	lineGroup.add( 'slide', { name:'Line Weight', value:aLegalPad.pageSettings.lineWeight, min:0.1, max:2, step:0.1, callback:changeLineWeight } );
	lineGroup.add( 'slide', { name:'Line Height', value:aLegalPad.pageSettings.lineHeight, min:5, max:50, step:1, callback:changeLineHeight } );
	lineGroup.add( 'color', { name:'Line Colour', ctype:'html', value:aLegalPad.getLineColourAsArray(), callback:changeLineColour } );
	lineGroup.add( 'empty', { h:10 } );

	// grid group
	let gridGroup = gui.add( 'group', { name:'Other', h:30, color:'#fff' } );
	gridGroup.add( 'slide', { name:'Grid Size', value:aLegalPad.pageSettings.gridSize, min:2, max:20, step:1, callback:changeGridSize } );
	gridGroup.add( 'slide', { name:'Grid Density,', value:aLegalPad.pageSettings.gridDensity, min:1, max:1000, step:1, callback:changeGridDensity } );
	gridGroup.add( 'empty', { h:10 } );

	gui.add( 'string', { name:'Seed', value:aLegalPad.seed, callback:changeSeed } );

	gui.add( 'empty', { h:10 } );
	gui.add( 'button', { value: 'Redraw' } ).onChange( callbackNewPage );
	gui.add( 'button', { value: 'Download Page' } ).onChange( callbackSave );

}

const changePaperSize = function( selectedSize ) {
	aLegalPad.setPaperSize( selectedSize );
}
const changeLayout = function( selectedLayout ) {
	aLegalPad.setLayout( selectedLayout );
}
const changeScale = function( newScale ) {
	aLegalPad.setRatio( newScale );
}

const changePaperColour = function( newValue ) {
	aLegalPad.setPageColour( newValue );
}

const changeTopMargin = function( newValue ) {
	aLegalPad.setTopMargin( newValue );
}

const changeLineHeight = function( newValue ) {
	aLegalPad.setLineHeight( newValue );
}
const changeLineWeight = function( newValue ) {
	aLegalPad.setLineWeight( newValue );
}
const changeLineColour = function( newValue ) {
	aLegalPad.setLineColour( newValue );
}
const changeLeftMargin = function( newValue ) {
	aLegalPad.setLeftMargin( newValue );
}
const changeMarginColour = function( newValue ) {
	aLegalPad.setMarginColour( newValue );
}
const changeMarginWeight = function( newValue ) {
	aLegalPad.setMarginWeight( newValue );
}

const changeGridSize = function( newValue ) {
	aLegalPad.setGridSize( newValue );
}
const changeGridDensity = function( newValue ) {
	aLegalPad.setGridDensity( newValue );
}

const callbackSave = function( name ){
	aLegalPad.saveLegalPage();
}
const callbackNewPage = function( name ) {
	aLegalPad.newRandomSeed();
}

const changeSeed = function( newValue ) {
	aLegalPad.seed = newValue;
}