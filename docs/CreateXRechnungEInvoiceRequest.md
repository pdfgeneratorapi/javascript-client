# PDFGeneratorAPI.CreateXRechnungEInvoiceRequest

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**data** | **Object** | JSON payload that represents the Peppol BIS Billing 3.0 UBL Invoice (https://docs.peppol.eu/poacc/billing/3.0/) Use the Get schema endpoint to see the detailed payload structure. The object has a single key, &#x60;ubl:Invoice&#x60;; any other key is rejected with 422. | 
**type** | **String** | Syntax of the XRechnung invoice. &#x60;UBL&#x60;, the default, produces XRechnung UBL; &#x60;CII&#x60; produces XRechnung CII. | [optional] [default to &#39;UBL&#39;]
**output** | **String** | Response format. When the \&quot;file\&quot; option is used the API returns the file inline. | [optional] [default to &#39;base64&#39;]



## Enum: TypeEnum


* `UBL` (value: `"UBL"`)

* `CII` (value: `"CII"`)





## Enum: OutputEnum


* `base64` (value: `"base64"`)

* `file` (value: `"file"`)




