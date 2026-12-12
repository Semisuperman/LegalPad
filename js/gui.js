

function setupGui() {

	// interface
	let gui = new UIL.Gui({
		css: 'left:20px; top:20px;',
		background: '#000',
		w: 250
	} );

	gui.add( 'title', { name: 'LegalPad'} );
	gui.add( 'empty', { h:10 })

	// the page settings
	let pageGroup = gui.add( 'group', { name:'Page', h:30, color:page.backgroundColour })
	pageGroup.add( 'list', { name:'Page Size', value:page.paperSize, list:Object.keys( page.paperSizes ), w:200, callback:ChangePaperSize});
	pageGroup.add( 'color', { name:'Page Colour', ctype:'html', value:page.GetPageColourAsArray(), callback:ChangePaperColour });
	pageGroup.add( 'slide', { name:'Scale', value:page.ratio, min:.2, max:5, step:0.1, callback:ChangeScale } );
	pageGroup.add( 'list', { name:'Layout', value:page.layout, list:Object.keys( page.layouts ), w:200, callback:ChangeLayout});
	pageGroup.add( 'empty', { h:10 })

	// margin group
	let marginGroup = gui.add( 'group', { name:'Margins', h:30, color:page.marginColour })
	marginGroup.add( 'slide', { name:'Top Margin', value:page.topMargin, min:0, max:100, step:1, callback:ChangeTopMargin } );
	marginGroup.add( 'empty', { h:5 })
	marginGroup.add( 'slide', { name:'Margin Weight', value:page.marginWeight, min:0.1, max:2, step:0.1, callback:ChangeMarginWeight } );
	marginGroup.add( 'slide', { name:'Left Margin', value:page.leftMargin, min:0, max:100, step:1, callback:ChangeLeftMargin } );
	marginGroup.add( 'color', { name:'Margin Colour', ctype:'html', value:page.GetMarginColourAsArray(), callback:ChangeMarginColour });
	marginGroup.add( 'empty', { h:10 })

	// line group
	let lineGroup = gui.add( 'group', { name:'Line', h:30, color:page.lineColour })
	lineGroup.add( 'slide', { name:'Line Weight', value:page.lineWeight, min:0.1, max:2, step:0.1, callback:ChangeLineWeight } );
	lineGroup.add( 'slide', { name:'Line Height', value:page.lineHeight, min:5, max:50, step:1, callback:ChangeLineHeight } );
	lineGroup.add( 'color', { name:'Line Colour', ctype:'html', value:page.GetLineColourAsArray(), callback:ChangeLineColour });
	lineGroup.add( 'empty', { h:10 })

	// grid group
	let gridGroup = gui.add( 'group', { name:'Other', h:30, color:'#fff' })
	gridGroup.add( 'slide', { name:'Grid Size', value:page.gridSize, min:2, max:20, step:1, callback:ChangeGridSize } );
	gridGroup.add( 'slide', { name:'Grid Density,', value:page.gridDensity, min:1, max:1000, step:1, callback:ChangeGridDensity } );
	gridGroup.add( 'empty', { h:10 })

	gui.add( 'string', { name:'Seed', value:page.seed, callback:ChangeSeed } );

	gui.add( 'empty', { h:10 })
	gui.add( 'button', { value: 'Redraw' }).onChange( callbackNewPage )
	gui.add( 'button', { value: 'Download Page' }).onChange( callbackSave )

}

const ChangePaperSize = function( selectedSize ) {
	page.SetPaperSize( selectedSize );
	page.NewPage();
}
const ChangeLayout = function( selectedLayout ) {
	page.SetLayout( selectedLayout );
	page.NewPage();
}
const ChangeScale = function( newValue ) {
	page.ratio = newValue;
	page.NewPage();
}

const ChangePaperColour = function( newValue ) {
	page.backgroundColour = newValue;
	page.DrawPage();
}

const ChangeTopMargin = function( newValue ) {
	page.SetTopMargin( newValue );
	page.NewPage();
}

const ChangeLineHeight = function( newValue ) {
	page.SetLineHeight( newValue );
	page.NewPage();
}
const ChangeLineWeight = function( newValue ) {
	page.lineWeight = newValue;
	page.DrawPage();
}
const ChangeLineColour = function( newValue ) {
	page.lineColour = newValue;
	page.DrawPage();
}
const ChangeLeftMargin = function( newValue ) {
	page.SetLeftMargin( newValue );
	page.NewPage();
}
const ChangeMarginColour = function( newValue ) {
	page.SetMarginColour( newValue );
	page.DrawPage();
}
const ChangeMarginWeight = function( newValue ) {
	page.marginWeight = newValue;
	page.DrawPage();
}

const ChangeGridSize = function( newValue ) {
	page.SetGridSize( newValue );
	// page.gridSize = newValue;
	page.NewPage();
}
const ChangeGridDensity = function( newValue ) {
	page.gridDensity = newValue;
	page.NewPage();
}

const callbackSave = function( name ){
	page.SaveLegalPage();
}
const callbackNewPage = function( name ) {
	page.NewRandomSeed()
	page.NewPage();
}

const ChangeSeed = function( newValue ) {
	page.seed = newValue;
	page.NewPage();
}