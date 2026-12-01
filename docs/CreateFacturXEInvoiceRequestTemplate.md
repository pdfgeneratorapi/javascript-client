# PDFGeneratorAPI.CreateFacturXEInvoiceRequestTemplate

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**id** | [**CreateFacturXEInvoiceRequestTemplateId**](CreateFacturXEInvoiceRequestTemplateId.md) |  | 
**version_id** | **Number** | Template version ID | [optional] 
**data** | **Object** | JSON payload that represents the Peppol BIS Billing 3.0 UBL Invoice (https://docs.peppol.eu/poacc/billing/3.0/) Use the Get schema endpoint to see the detailed payload structure. The object has a single key, &#x60;ubl:Invoice&#x60;; any other key is rejected with 422. The PDF is rendered from the same data, so the template can only use fields inside &#x60;ubl:Invoice&#x60;. | 


