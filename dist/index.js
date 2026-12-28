/** @license Apache-2.0 */

'use strict';

/**
* Return the index of the first element in a one-dimensional ndarray which is less than a corresponding element in another one-dimensional ndarray.
*
* @module @stdlib/blas-ext-base-ndarray-gfirst-index-less-than
*
* @example
* var vector = require( '@stdlib/ndarray-vector-ctor' );
* var scalar2ndarray = require( '@stdlib/ndarray-from-scalar' );
* var gfirstIndexLessThan = require( '@stdlib/blas-ext-base-ndarray-gfirst-index-less-than' );
*
* var x = vector( [ 0.0, 0.0, 0.0, 0.0 ], 'generic' );
* var y = vector( [ 0.0, 0.0, 1.0, 0.0 ], 'generic' );
*
* var fromIndex = scalar2ndarray( 0, {
*     'dtype': 'generic'
* });
*
* var idx = gfirstIndexLessThan( [ x, y, fromIndex ] );
* // returns 2
*/

// MODULES //

var main = require( './main.js' );


// EXPORTS //

module.exports = main;
