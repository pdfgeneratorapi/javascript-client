/**
 * PDF Generator API
 * # Introduction [PDF Generator API](https://pdfgeneratorapi.com) allows you easily generate transactional PDF documents and reduce the development and support costs by enabling your users to create and manage their document templates using a browser-based drag-and-drop document editor.  The PDF Generator API features a web API architecture, allowing you to code in the language of your choice. This API supports the JSON media type, and uses UTF-8 character encoding.  ## Base URL The base URL for all the API endpoints is `https://us1.pdfgeneratorapi.com/api/v4`  For example * `https://us1.pdfgeneratorapi.com/api/v4/templates` * `https://us1.pdfgeneratorapi.com/api/v4/workspaces` * `https://us1.pdfgeneratorapi.com/api/v4/templates/123123`  ## Editor PDF Generator API comes with a powerful drag & drop editor that allows to create any kind of document templates, from barcode labels to invoices, quotes and reports. You can find tutorials and videos from our [Support Portal](https://support.pdfgeneratorapi.com). * [Component specification](https://support.pdfgeneratorapi.com/en/category/components-1ffseaj/) * [Expression Language documentation](https://support.pdfgeneratorapi.com/en/category/expression-language-q203pa/) * [Frequently asked questions and answers](https://support.pdfgeneratorapi.com/en/category/qanda-1ov519d/)  ## Definitions  ### Organization Organization is a group of workspaces owned by your account.  ### Workspace Workspace contains templates. Each workspace has access to their own templates and organization default templates.  ### Master Workspace Master Workspace is the main/default workspace of your Organization. The Master Workspace identifier is the email you signed up with.  ### Default Template Default template is a template that is available for all workspaces by default. You can set the template access type under Page Setup. If template has \"Organization\" access then your users can use them from the \"New\" menu in the Editor.  ### Data Field Data Field is a placeholder for the specific data in your JSON data set. In this example JSON you can access the buyer name using Data Field `{paymentDetails::buyerName}`. The separator between depth levels is :: (two colons). When designing the template you don’t have to know every Data Field, our editor automatically extracts all the available fields from your data set and provides an easy way to insert them into the template. ``` {     \"documentNumber\": 1,     \"paymentDetails\": {         \"method\": \"Credit Card\",         \"buyerName\": \"John Smith\"     },     \"items\": [         {             \"id\": 1,             \"name\": \"Item one\"         }     ] } ```  ## Rate limiting Our API endpoints use IP-based rate limiting and allow you to make up to 2 requests per second and 60 requests per minute. If you make more requests, you will receive a response with HTTP code 429.  Response headers contain additional values:  | Header   | Description                    | |--------|--------------------------------| | X-RateLimit-Limit    | Maximum requests per minute                   | | X-RateLimit-Remaining    | The requests remaining in the current minute               | | Retry-After     | How many seconds you need to wait until you are allowed to make requests |  *  *  *  *  *  # Libraries and SDKs ## Postman Collection We have created a [Postman Collection](https://www.postman.com/pdfgeneratorapi/workspace/pdf-generator-api-public-workspace/overview) so you can easily test all the API endpoints without developing and code.   ## Client Libraries All our Client Libraries are auto-generated using [OpenAPI Generator](https://openapi-generator.tech/) which uses the OpenAPI v3 specification to automatically generate a client library in specific programming language.  * [PHP Client](https://github.com/pdfgeneratorapi/php-client) * [Java Client](https://github.com/pdfgeneratorapi/java-client) * [Ruby Client](https://github.com/pdfgeneratorapi/ruby-client) * [Python Client](https://github.com/pdfgeneratorapi/python-client) * [Javascript Client](https://github.com/pdfgeneratorapi/javascript-client)  We have validated the generated libraries, but let us know if you find any anomalies in the client code.  ## Model Context Protocol (MCP) Server Integrate document generation directly into your AI agents and LLM applications using our official Model Context Protocol (MCP) Server.  The MCP server provides a standardized interface that allows AI assistants (like Claude Desktop and other MCP-compatible clients) to securely interact with the PDF Generator API. With it, your AI applications can automatically fetch workspaces, retrieve templates, merge data, and generate PDF documents on the fly.  [Get PDF Generator API MCP Server](https://github.com/pdfgeneratorapi/mcp-server) *  *  *  *  *   # Authentication The PDF Generator API uses __JSON Web Tokens (JWT)__ to authenticate all API requests. These tokens offer a method to establish secure server-to-server authentication by transferring a compact JSON object with a signed payload of your account’s API Key and Secret. When authenticating to the PDF Generator API, a JWT should be generated uniquely by a __server-side application__ and included as a __Bearer Token__ in the header of each request.   <SecurityDefinitions />  ## Accessing your API Key and Secret You can find your __API Key__ and __API Secret__ from the __Account Settings__ page after you login to PDF Generator API [here](https://pdfgeneratorapi.com/login).  ## Creating a JWT JSON Web Tokens are composed of three sections: a header, a payload (containing a claim set), and a signature. The header and payload are JSON objects, which are serialized to UTF-8 bytes, then encoded using base64url encoding.  The JWT's header, payload, and signature are concatenated with periods (.). As a result, a JWT typically takes the following form: ``` {Base64url encoded header}.{Base64url encoded payload}.{Base64url encoded signature} ```  We recommend and support libraries provided on [jwt.io](https://jwt.io/). While other libraries can create JWT, these recommended libraries are the most robust.  ### Header Property `alg` defines which signing algorithm is being used. PDF Generator API users HS256. Property `typ` defines the type of token and it is always JWT. ``` {   \"alg\": \"HS256\",   \"typ\": \"JWT\" } ```  ### Payload The second part of the token is the payload, which contains the claims  or the pieces of information being passed about the user and any metadata required. It is mandatory to specify the following claims: * issuer (`iss`): Your API key * subject (`sub`): Workspace identifier * expiration time (`exp`): Timestamp (unix epoch time) until the token is valid. It is highly recommended to set the exp timestamp for a short period, i.e. a matter of seconds. This way, if a token is intercepted or shared, the token will only be valid for a short period of time.  ``` {   \"iss\": \"ad54aaff89ffdfeff178bb8a8f359b29fcb20edb56250b9f584aa2cb0162ed4a\",   \"sub\": \"demo.example@actualreports.com\",   \"exp\": 1586112639 } ```  ### Payload for Partners Our partners can send their unique identifier (provided by us) in JWT's partner_id claim. If the `partner_id` value is specified in the JWT, the organization making the request is automatically connected to the partner account. * Partner ID (`partner_id`): Unique identifier provide by PDF Generator API team  ``` {   \"iss\": \"ad54aaff89ffdfeff178bb8a8f359b29fcb20edb56250b9f584aa2cb0162ed4a\",   \"sub\": \"demo.example@actualreports.com\",   \"partner_id\": \"my-partner-identifier\",   \"exp\": 1586112639 } ```  ### Signature To create the signature part you have to take the encoded header, the encoded payload, a secret, the algorithm specified in the header, and sign that. The signature is used to verify the message wasn't changed along the way, and, in the case of tokens signed with a private key, it can also verify that the sender of the JWT is who it says it is. ``` HMACSHA256(     base64UrlEncode(header) + \".\" +     base64UrlEncode(payload),     API_SECRET) ```  ### Putting all together The output is three Base64-URL strings separated by dots. The following shows a JWT that has the previous header and payload encoded, and it is signed with a secret. ``` eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJhZDU0YWFmZjg5ZmZkZmVmZjE3OGJiOGE4ZjM1OWIyOWZjYjIwZWRiNTYyNTBiOWY1ODRhYTJjYjAxNjJlZDRhIiwic3ViIjoiZGVtby5leGFtcGxlQGFjdHVhbHJlcG9ydHMuY29tIn0.SxO-H7UYYYsclS8RGWO1qf0z1cB1m73wF9FLl9RCc1Q  // Base64 encoded header: eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 // Base64 encoded payload: eyJpc3MiOiJhZDU0YWFmZjg5ZmZkZmVmZjE3OGJiOGE4ZjM1OWIyOWZjYjIwZWRiNTYyNTBiOWY1ODRhYTJjYjAxNjJlZDRhIiwic3ViIjoiZGVtby5leGFtcGxlQGFjdHVhbHJlcG9ydHMuY29tIn0 // Signature: SxO-H7UYYYsclS8RGWO1qf0z1cB1m73wF9FLl9RCc1Q ```  ## Temporary JWTs You can create a temporary token in [Account Settings](https://pdfgeneratorapi.com/account/organization) page after you login to PDF Generator API. The generated token uses your email address as the subject (`sub`) value and is valid for __15 minutes__. You can also use [jwt.io](https://jwt.io/) to generate test tokens for your API calls. These test tokens should never be used in production applications. *  *  *  *  *  # Error codes  Every error response is a JSON object with a `message` string. Request validation failures (422) also include an `errors` object keyed by the field that failed.  ```json {   \"message\": \"The identifier field is required.\",   \"errors\": {     \"identifier\": [\"The identifier field is required.\"]   } } ```  | Code   | Description                    | |--------|--------------------------------| | 400    | Bad Request                    | | 401    | Unauthorized                   | | 402    | Payment Required               | | 403    | Forbidden                      | | 404    | Not Found                      | | 405    | Method Not Allowed             | | 409    | Conflict                       | | 410    | Gone                           | | 422    | Unprocessable Entity           | | 429    | Too Many Requests              | | 500    | Internal Server Error          | | 503    | Service Unavailable            |  ## 401 Unauthorized | Description                                                                       | |-----------------------------------------------------------------------------------| | Authentication failed: JWT Token missing.                                         | | Authentication failed: Malformed JWT Token.                                       | | Authentication failed: Expired JWT Token.                                         | | Authentication failed: Invalid workspace.                                         | | Authentication failed: Invalid organization.                                      | | Authentication failed: This application no longer has access to the workspace.   | | Authentication failed: The sub field is required. (also `iss` and `exp`)          |  ## 402 Payment Required | Description                                                                       | |-----------------------------------------------------------------------------------| | Your account is suspended, please upgrade your account or contact support@pdfgeneratorapi.com. |  ## 403 Forbidden | Description                                                                       | |-----------------------------------------------------------------------------------| | You don't have permission to access this content. Please get in touch with your organization administrator to update your access permissions. | | This application was not granted permission for this request.                    | | Deleting own user is not allowed.                                                 | | Deleting organization owner is not allowed.                                       |  ## 404 Not Found | Description                                                                       | |-----------------------------------------------------------------------------------| | Entity not found.                                                                 | | Route not found.                                                                  | | Workspace doesn’t have access to read the template.                               |  ## 422 Unprocessable Entity | Description                                                                       | |-----------------------------------------------------------------------------------| | Unable to parse JSON, please check formatting.                                    | | Template id should be a numeric value.                                            | | The per page must be at least 1. (with `errors.per_page`)                         |  ## 429 Too Many Requests | Description                                                                       | |-----------------------------------------------------------------------------------| | Per-second rate limit exceeded. Please slow down your requests.                   | | Per-minute rate limit exceeded. Please try again in a minute.                     | | Global per-second rate limit exceeded. Please slow down your requests.            | | Global per-minute rate limit exceeded. Please try again in a minute.              |  *  *  *  *  * 
 *
 * The version of the OpenAPI document: 4.0.36
 * Contact: support@pdfgeneratorapi.com
 *
 * NOTE: This class is auto generated by OpenAPI Generator (https://openapi-generator.tech).
 * https://openapi-generator.tech
 * Do not edit the class manually.
 *
 */


import ApiClient from "../ApiClient";
import CopyTemplateRequest from '../model/CopyTemplateRequest';
import Error from '../model/Error';
import GetTemplateSchema200Response from '../model/GetTemplateSchema200Response';
import ImportTemplateRequest from '../model/ImportTemplateRequest';
import InlineObject1 from '../model/InlineObject1';
import InlineObject18 from '../model/InlineObject18';
import InlineObject2 from '../model/InlineObject2';
import InlineObject3 from '../model/InlineObject3';
import InlineObject4 from '../model/InlineObject4';
import MeasureText200Response from '../model/MeasureText200Response';
import MeasureTextRequest from '../model/MeasureTextRequest';
import OpenEditorRequest from '../model/OpenEditorRequest';
import TemplateDefinitionNew from '../model/TemplateDefinitionNew';
import TemplateDefinitionUpdate from '../model/TemplateDefinitionUpdate';
import ValidationError from '../model/ValidationError';

/**
* Templates service.
* @module PDFGeneratorAPI/TemplatesApi
* @version 8.0.36
*/
export default class TemplatesApi {

    /**
    * Constructs a new TemplatesApi. 
    * @alias module:PDFGeneratorAPI/TemplatesApi
    * @class
    * @param {module:ApiClient} [apiClient] Optional API client implementation to use,
    * default to {@link module:ApiClient#instance} if unspecified.
    */
    constructor(apiClient) {
        this.apiClient = apiClient || ApiClient.instance;
    }


    /**
     * Callback function to receive the result of the copyTemplate operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~copyTemplateCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject18} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Copy template
     * Creates a copy of a template to the workspace specified in authentication parameters.
     * @param {Number} template_id Template unique identifier
     * @param {Object} opts Optional parameters
     * @param {module:model/CopyTemplateRequest} [copy_template_request] 
     * @param {module:PDFGeneratorAPI/TemplatesApi~copyTemplateCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject18}
     */
    copyTemplate(template_id, opts, callback) {
      opts = opts || {};
      let postBody = opts['copy_template_request'];
      // verify the required parameter 'template_id' is set
      if (template_id === undefined || template_id === null) {
        throw new Error("Missing the required parameter 'template_id' when calling copyTemplate");
      }

      let pathParams = {
        'templateId': template_id
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = ['application/json'];
      let accepts = ['application/json'];
      let returnType = InlineObject18;
      return this.apiClient.callApi(
        '/templates/{templateId}/copy', 'POST',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the createTemplate operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~createTemplateCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject18} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Create template
     * Creates a new template. If template configuration is not specified in the request body then an empty template is created. Template is placed to the workspace specified in authentication params. Template configuration must be sent in the request body.
     * @param {module:model/TemplateDefinitionNew} template_definition_new Template configuration
     * @param {module:PDFGeneratorAPI/TemplatesApi~createTemplateCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject18}
     */
    createTemplate(template_definition_new, callback) {
      let postBody = template_definition_new;
      // verify the required parameter 'template_definition_new' is set
      if (template_definition_new === undefined || template_definition_new === null) {
        throw new Error("Missing the required parameter 'template_definition_new' when calling createTemplate");
      }

      let pathParams = {
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = ['application/json'];
      let accepts = ['application/json'];
      let returnType = InlineObject18;
      return this.apiClient.callApi(
        '/templates', 'POST',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the deleteTemplate operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~deleteTemplateCallback
     * @param {String} error Error message, if any.
     * @param data This operation does not return a value.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Delete template
     * Deletes the template from workspace
     * @param {Number} template_id Template unique identifier
     * @param {module:PDFGeneratorAPI/TemplatesApi~deleteTemplateCallback} callback The callback function, accepting three arguments: error, data, response
     */
    deleteTemplate(template_id, callback) {
      let postBody = null;
      // verify the required parameter 'template_id' is set
      if (template_id === undefined || template_id === null) {
        throw new Error("Missing the required parameter 'template_id' when calling deleteTemplate");
      }

      let pathParams = {
        'templateId': template_id
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = [];
      let accepts = ['application/json'];
      let returnType = null;
      return this.apiClient.callApi(
        '/templates/{templateId}', 'DELETE',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the getTemplate operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~getTemplateCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject18} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Get template
     * Returns template configuration
     * @param {Number} template_id Template unique identifier
     * @param {Object} opts Optional parameters
     * @param {module:model/String} [images = 'include')] `omit` replaces every file embedded in the definition with a short marker naming its type and size, such as `[omitted: image/png, 48 KB]`: an image given as a data URI (a component's `value`, a page's `backgroundImage`, an entry of `resources`) and the `backgroundPdf`. The rest of the definition is unchanged. A definition that still carries a marker cannot be saved: read the template with its images to change it, or change it with the template builder. `include`, the default, returns the definition whole. 
     * @param {module:PDFGeneratorAPI/TemplatesApi~getTemplateCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject18}
     */
    getTemplate(template_id, opts, callback) {
      opts = opts || {};
      let postBody = null;
      // verify the required parameter 'template_id' is set
      if (template_id === undefined || template_id === null) {
        throw new Error("Missing the required parameter 'template_id' when calling getTemplate");
      }

      let pathParams = {
        'templateId': template_id
      };
      let queryParams = {
        'images': opts['images']
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = [];
      let accepts = ['application/json'];
      let returnType = InlineObject18;
      return this.apiClient.callApi(
        '/templates/{templateId}', 'GET',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the getTemplateData operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~getTemplateDataCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject2} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Get template data fields
     * Returns all data fields used in the template. Returns structured JSON data that can be used to check which data fields are used in template or autogenerate sample data. 
     * @param {Number} template_id Template unique identifier
     * @param {module:PDFGeneratorAPI/TemplatesApi~getTemplateDataCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject2}
     */
    getTemplateData(template_id, callback) {
      let postBody = null;
      // verify the required parameter 'template_id' is set
      if (template_id === undefined || template_id === null) {
        throw new Error("Missing the required parameter 'template_id' when calling getTemplateData");
      }

      let pathParams = {
        'templateId': template_id
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = [];
      let accepts = ['application/json'];
      let returnType = InlineObject2;
      return this.apiClient.callApi(
        '/templates/{templateId}/data', 'GET',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the getTemplateSchema operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~getTemplateSchemaCallback
     * @param {String} error Error message, if any.
     * @param {module:model/GetTemplateSchema200Response} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Get schema
     * Returns Template JSON Schema which defines the structure of the Template Definition.
     * @param {module:PDFGeneratorAPI/TemplatesApi~getTemplateSchemaCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/GetTemplateSchema200Response}
     */
    getTemplateSchema(callback) {
      let postBody = null;

      let pathParams = {
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = [];
      let contentTypes = [];
      let accepts = ['application/json'];
      let returnType = GetTemplateSchema200Response;
      return this.apiClient.callApi(
        '/templates/schema', 'GET',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the getTemplates operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~getTemplatesCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject4} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Get templates
     * Returns a list of templates available for the authenticated workspace
     * @param {Object} opts Optional parameters
     * @param {String} [name] Filter template by name
     * @param {String} [tags] Filter template by tags
     * @param {module:model/String} [access = '')] Filter template by access type. No values returns all templates. private - returns only private templates, organization - returns only organization templates.
     * @param {Number} [page = 1)] Pagination: page to return
     * @param {Number} [per_page = 15)] Pagination: How many records to return per page
     * @param {module:model/String} [order_by = 'updated_at')] Field to sort the templates by. Ignored when `name` or `tags` is set.
     * @param {module:model/String} [order_direction = 'desc')] Sort direction. Ignored when `name` or `tags` is set.
     * @param {String} [search] Returns templates whose ID, name, tags, creation date or modification date contains the search value. Ignored when `name` or `tags` is set.
     * @param {module:PDFGeneratorAPI/TemplatesApi~getTemplatesCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject4}
     */
    getTemplates(opts, callback) {
      opts = opts || {};
      let postBody = null;

      let pathParams = {
      };
      let queryParams = {
        'name': opts['name'],
        'tags': opts['tags'],
        'access': opts['access'],
        'page': opts['page'],
        'per_page': opts['per_page'],
        'order_by': opts['order_by'],
        'order_direction': opts['order_direction'],
        'search': opts['search']
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = [];
      let accepts = ['application/json'];
      let returnType = InlineObject4;
      return this.apiClient.callApi(
        '/templates', 'GET',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the importTemplate operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~importTemplateCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject18} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Import template
     * Creates a template from existing PDF
     * @param {module:model/ImportTemplateRequest} import_template_request Import a PDF via URL or base64 string as template
     * @param {module:PDFGeneratorAPI/TemplatesApi~importTemplateCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject18}
     */
    importTemplate(import_template_request, callback) {
      let postBody = import_template_request;
      // verify the required parameter 'import_template_request' is set
      if (import_template_request === undefined || import_template_request === null) {
        throw new Error("Missing the required parameter 'import_template_request' when calling importTemplate");
      }

      let pathParams = {
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = ['application/json'];
      let accepts = ['application/json'];
      let returnType = InlineObject18;
      return this.apiClient.callApi(
        '/templates/import', 'POST',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the measureText operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~measureTextCallback
     * @param {String} error Error message, if any.
     * @param {module:model/MeasureText200Response} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Measure text
     * Lays out up to 20 texts the way a template's text components draw them and returns, for each, its width on one line, the lines it breaks into at the given width and its height, so a text box can be sized before the template is rendered. Font sizes are in pixels; widths and heights are in `unit`. A text is measured as given: `{placeholders}` are not filled in. A text containing HTML is measured for its height only, the height the template's layout gives it; its `width`, `lines` and `line_count` are `null`. 
     * @param {module:model/MeasureTextRequest} measure_text_request 
     * @param {module:PDFGeneratorAPI/TemplatesApi~measureTextCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/MeasureText200Response}
     */
    measureText(measure_text_request, callback) {
      let postBody = measure_text_request;
      // verify the required parameter 'measure_text_request' is set
      if (measure_text_request === undefined || measure_text_request === null) {
        throw new Error("Missing the required parameter 'measure_text_request' when calling measureText");
      }

      let pathParams = {
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = ['application/json'];
      let accepts = ['application/json'];
      let returnType = MeasureText200Response;
      return this.apiClient.callApi(
        '/templates/measure-text', 'POST',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the openEditor operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~openEditorCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject3} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Open editor
     * Returns an unique URL which you can use to redirect your user to the editor from your application or use the generated URL as iframe source to show the editor within your application. When using iframe, make sure that your browser allows third-party cookies. 
     * @param {Number} template_id Template unique identifier
     * @param {module:model/OpenEditorRequest} open_editor_request 
     * @param {module:PDFGeneratorAPI/TemplatesApi~openEditorCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject3}
     */
    openEditor(template_id, open_editor_request, callback) {
      let postBody = open_editor_request;
      // verify the required parameter 'template_id' is set
      if (template_id === undefined || template_id === null) {
        throw new Error("Missing the required parameter 'template_id' when calling openEditor");
      }
      // verify the required parameter 'open_editor_request' is set
      if (open_editor_request === undefined || open_editor_request === null) {
        throw new Error("Missing the required parameter 'open_editor_request' when calling openEditor");
      }

      let pathParams = {
        'templateId': template_id
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = ['application/json'];
      let accepts = ['application/json'];
      let returnType = InlineObject3;
      return this.apiClient.callApi(
        '/templates/{templateId}/editor', 'POST',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the updateTemplate operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~updateTemplateCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject18} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Update template
     * Updates template configuration. Each top-level field sent (name, layout, pages and the rest) replaces the stored one, so pages must be complete, with every component. A field left out keeps its stored value, the name included.
     * @param {Number} template_id Template unique identifier
     * @param {module:model/TemplateDefinitionUpdate} template_definition_update The template configuration to change
     * @param {module:PDFGeneratorAPI/TemplatesApi~updateTemplateCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject18}
     */
    updateTemplate(template_id, template_definition_update, callback) {
      let postBody = template_definition_update;
      // verify the required parameter 'template_id' is set
      if (template_id === undefined || template_id === null) {
        throw new Error("Missing the required parameter 'template_id' when calling updateTemplate");
      }
      // verify the required parameter 'template_definition_update' is set
      if (template_definition_update === undefined || template_definition_update === null) {
        throw new Error("Missing the required parameter 'template_definition_update' when calling updateTemplate");
      }

      let pathParams = {
        'templateId': template_id
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = ['JSONWebTokenAuth'];
      let contentTypes = ['application/json'];
      let accepts = ['application/json'];
      let returnType = InlineObject18;
      return this.apiClient.callApi(
        '/templates/{templateId}', 'PUT',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }

    /**
     * Callback function to receive the result of the validateTemplate operation.
     * @callback module:PDFGeneratorAPI/TemplatesApi~validateTemplateCallback
     * @param {String} error Error message, if any.
     * @param {module:model/InlineObject1} data The data returned by the service call.
     * @param {String} response The complete HTTP response.
     */

    /**
     * Validate template
     * Validates if the provided template configuration matches the template JSON schema.
     * @param {module:model/TemplateDefinitionNew} template_definition_new Template configuration
     * @param {module:PDFGeneratorAPI/TemplatesApi~validateTemplateCallback} callback The callback function, accepting three arguments: error, data, response
     * data is of type: {@link module:model/InlineObject1}
     */
    validateTemplate(template_definition_new, callback) {
      let postBody = template_definition_new;
      // verify the required parameter 'template_definition_new' is set
      if (template_definition_new === undefined || template_definition_new === null) {
        throw new Error("Missing the required parameter 'template_definition_new' when calling validateTemplate");
      }

      let pathParams = {
      };
      let queryParams = {
      };
      let headerParams = {
      };
      let formParams = {
      };

      let authNames = [];
      let contentTypes = ['application/json'];
      let accepts = ['application/json'];
      let returnType = InlineObject1;
      return this.apiClient.callApi(
        '/templates/validate', 'POST',
        pathParams, queryParams, headerParams, formParams, postBody,
        authNames, contentTypes, accepts, returnType, null, callback
      );
    }


}
