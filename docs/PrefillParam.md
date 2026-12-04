# PDFGeneratorAPI.PrefillParam

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id_code** | **String** |  | [optional] 
**first_name** | **String** |  | [optional] 
**last_name** | **String** |  | [optional] 
**email** | **String** |  | [optional] 
**signature_id** | **String** |  | [optional] 
**editable** | **Boolean** |  | [optional] [default to true]
**signature_type** | **String** | How the document is signed: &#x60;draw&#x60;, the signer draws their signature; &#x60;simple-electronic-signature&#x60;, the signed document is sealed with a Simple Electronic Signature; &#x60;draw-simple-electronic-signature&#x60;, both. Null for the organization&#39;s signing settings. The two with a Simple Electronic Signature need it on the pricing plan; without it, the request is refused with a 422. | [optional] 



## Enum: SignatureTypeEnum


* `draw` (value: `"draw"`)

* `simple-electronic-signature` (value: `"simple-electronic-signature"`)

* `draw-simple-electronic-signature` (value: `"draw-simple-electronic-signature"`)




