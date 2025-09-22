const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
 
const config = getDefaultConfig(__dirname)
 

//the input was changed here 
module.exports = withNativeWind(config, { input: './app/globals.css' });