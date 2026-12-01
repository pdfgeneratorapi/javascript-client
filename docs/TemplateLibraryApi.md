# PDFGeneratorAPI.TemplateLibraryApi

All URIs are relative to *https://us1.pdfgeneratorapi.com/api/v4*

Method | HTTP request | Description
------------- | ------------- | -------------
[**getTemplateLibrary**](TemplateLibraryApi.md#getTemplateLibrary) | **GET** /templates/library | Get template library
[**getTemplateLibraryItem**](TemplateLibraryApi.md#getTemplateLibraryItem) | **GET** /templates/library/{publicId} | Open template from the library
[**getTemplateLibraryItems**](TemplateLibraryApi.md#getTemplateLibraryItems) | **GET** /templates/library/items | Open several templates from the library



## getTemplateLibrary

> GetTemplateLibrary200Response getTemplateLibrary(opts)

Get template library

Returns a list of publicly available templates from the template library. 

### Example

```javascript
import PDFGeneratorAPI from 'pdf-generator-api-client';

let apiInstance = new PDFGeneratorAPI.TemplateLibraryApi();
let opts = {
  'tags': "tags_example" // String | Filter template by tags
};
apiInstance.getTemplateLibrary(opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **tags** | **String**| Filter template by tags | [optional] 

### Return type

[**GetTemplateLibrary200Response**](GetTemplateLibrary200Response.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## getTemplateLibraryItem

> InlineObject18 getTemplateLibraryItem(public_id, opts)

Open template from the library

Returns the template definition for a public template identified by its &#x60;public_id&#x60;. 

### Example

```javascript
import PDFGeneratorAPI from 'pdf-generator-api-client';

let apiInstance = new PDFGeneratorAPI.TemplateLibraryApi();
let public_id = "bac8381bce1982e5f6957a0f52371336"; // String | Resource public id
let opts = {
  'images': "'include'" // String | `omit` replaces every file embedded in the definition with a short marker naming its type and size, such as `[omitted: image/png, 48 KB]`: an image given as a data URI (a component's `value`, a page's `backgroundImage`, an entry of `resources`) and the `backgroundPdf`. The rest of the definition is unchanged. A definition that still carries a marker cannot be saved: read the template with its images to change it, or change it with the template builder. `include`, the default, returns the definition whole. 
};
apiInstance.getTemplateLibraryItem(public_id, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **public_id** | **String**| Resource public id | 
 **images** | **String**| &#x60;omit&#x60; replaces every file embedded in the definition with a short marker naming its type and size, such as &#x60;[omitted: image/png, 48 KB]&#x60;: an image given as a data URI (a component&#39;s &#x60;value&#x60;, a page&#39;s &#x60;backgroundImage&#x60;, an entry of &#x60;resources&#x60;) and the &#x60;backgroundPdf&#x60;. The rest of the definition is unchanged. A definition that still carries a marker cannot be saved: read the template with its images to change it, or change it with the template builder. &#x60;include&#x60;, the default, returns the definition whole.  | [optional] [default to &#39;include&#39;]

### Return type

[**InlineObject18**](InlineObject18.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json


## getTemplateLibraryItems

> GetTemplateLibraryItems200Response getTemplateLibraryItems(ids, opts)

Open several templates from the library

Returns the template definitions of up to 5 public templates in one call, in the order of &#x60;ids&#x60;. An unknown &#x60;public_id&#x60; answers 404. 

### Example

```javascript
import PDFGeneratorAPI from 'pdf-generator-api-client';

let apiInstance = new PDFGeneratorAPI.TemplateLibraryApi();
let ids = ["null"]; // [String] | The `public_id`s of the library templates to open, comma separated, at most 5 and each once.
let opts = {
  'images': "'include'" // String | `omit` replaces every file embedded in the definition with a short marker naming its type and size, such as `[omitted: image/png, 48 KB]`: an image given as a data URI (a component's `value`, a page's `backgroundImage`, an entry of `resources`) and the `backgroundPdf`. The rest of the definition is unchanged. A definition that still carries a marker cannot be saved: read the template with its images to change it, or change it with the template builder. `include`, the default, returns the definition whole. 
};
apiInstance.getTemplateLibraryItems(ids, opts, (error, data, response) => {
  if (error) {
    console.error(error);
  } else {
    console.log('API called successfully. Returned data: ' + data);
  }
});
```

### Parameters


Name | Type | Description  | Notes
------------- | ------------- | ------------- | -------------
 **ids** | [**[String]**](String.md)| The &#x60;public_id&#x60;s of the library templates to open, comma separated, at most 5 and each once. | 
 **images** | **String**| &#x60;omit&#x60; replaces every file embedded in the definition with a short marker naming its type and size, such as &#x60;[omitted: image/png, 48 KB]&#x60;: an image given as a data URI (a component&#39;s &#x60;value&#x60;, a page&#39;s &#x60;backgroundImage&#x60;, an entry of &#x60;resources&#x60;) and the &#x60;backgroundPdf&#x60;. The rest of the definition is unchanged. A definition that still carries a marker cannot be saved: read the template with its images to change it, or change it with the template builder. &#x60;include&#x60;, the default, returns the definition whole.  | [optional] [default to &#39;include&#39;]

### Return type

[**GetTemplateLibraryItems200Response**](GetTemplateLibraryItems200Response.md)

### Authorization

No authorization required

### HTTP request headers

- **Content-Type**: Not defined
- **Accept**: application/json

