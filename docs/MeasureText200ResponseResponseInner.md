# PDFGeneratorAPI.MeasureText200ResponseResponseInner

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**width** | **Number** | The width of the text on one line, in &#x60;unit&#x60;, as it is drawn — its characters and the letter spacing between them. A text with line breaks is as wide as its widest line. With a negative &#x60;letterSpacing&#x60; it can be up to one spacing more than the narrowest width it fits on one line at, as lines are broken counting a spacing after the last character too. &#x60;null&#x60; for HTML. | [optional] 
**height** | **Number** | The height of the text at the given width, in &#x60;unit&#x60;; for plain text, &#x60;line_count&#x60; times &#x60;line_height&#x60;. | [optional] 
**line_height** | **Number** | The height of one line, in &#x60;unit&#x60;. | [optional] 
**line_count** | **Number** | How many lines the text breaks into at the given width. &#x60;null&#x60; for HTML. | [optional] 
**lines** | **[String]** | The text of each line, where it breaks. &#x60;null&#x60; for HTML. | [optional] 
**fits_on_one_line** | **Boolean** | Whether the text fits the width on one line. &#x60;null&#x60; for HTML. | [optional] 
**html** | **Boolean** | Whether the text contains HTML. | [optional] 


