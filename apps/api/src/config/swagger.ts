const errorResponse = {
    description: 'Error',
    content: {
        'application/json': {
            schema: { $ref: '#/components/schemas/ErrorResponse' },
        },
    },
};

const apiResponse = {
    description: 'OK',
    content: {
        'application/json': {
            schema: { $ref: '#/components/schemas/ApiResponse' },
        },
    },
};

export const swaggerSpec = {
    openapi: '3.0.0',
    info: {
        title: 'MCP Server API',
        version: '1.0.0',
        description: 'A comprehensive API for the MCP Server application',
        contact: {
            name: 'Abhimanyu Sikarwar',
            email: 'contact@example.com',
        },
        license: {
            name: 'MIT',
            url: 'https://opensource.org/licenses/MIT',
        },
    },
    servers: [
        {
            url: process.env.API_BASE_URL || 'http://localhost:3000',
            description: 'Development server',
        },
    ],
    components: {
        securitySchemes: {
            bearerAuth: {
                type: 'http',
                scheme: 'bearer',
                bearerFormat: 'JWT',
            },
            apiKey: {
                type: 'apiKey',
                in: 'header',
                name: 'x-api-key',
            },
        },
        schemas: {
            User: {
                type: 'object',
                properties: {
                    id: { type: 'string', description: 'Unique user identifier' },
                    email: { type: 'string', format: 'email', description: 'User email address' },
                    name: { type: 'string', description: 'User full name' },
                    profilePicture: { type: 'string', description: 'URL to user profile picture' },
                    subscription: {
                        type: 'string',
                        enum: ['free', 'premium', 'enterprise'],
                        description: 'User subscription tier',
                    },
                    authProvider: {
                        type: 'string',
                        enum: ['local', 'google', 'apple'],
                        description: 'Authentication provider',
                    },
                    emailVerified: { type: 'boolean', description: 'Email verification status' },
                    createdAt: { type: 'string', format: 'date-time', description: 'Account creation timestamp' },
                },
            },
            UserUpdateRequest: {
                type: 'object',
                properties: {
                    name: { type: 'string', description: 'User full name' },
                    profilePicture: { type: 'string', description: 'URL to user profile picture' },
                },
            },
            UserRegistrationRequest: {
                type: 'object',
                required: ['email', 'password', 'name'],
                properties: {
                    email: { type: 'string', format: 'email', description: 'User email address' },
                    password: { type: 'string', minLength: 6, description: 'User password (minimum 6 characters)' },
                    name: { type: 'string', description: 'User full name' },
                },
            },
            LoginRequest: {
                type: 'object',
                required: ['email', 'password'],
                properties: {
                    email: { type: 'string', format: 'email', description: 'User email address' },
                    password: { type: 'string', description: 'User password' },
                },
            },
            GoogleSignInRequest: {
                type: 'object',
                required: ['idToken'],
                properties: {
                    idToken: { type: 'string', description: 'Google ID token' },
                },
            },
            AppleSignInRequest: {
                type: 'object',
                required: ['idToken'],
                properties: {
                    idToken: { type: 'string', description: 'Apple ID token' },
                },
            },
            RefreshTokenRequest: {
                type: 'object',
                required: ['refreshToken'],
                properties: {
                    refreshToken: { type: 'string', description: 'Refresh token' },
                },
            },
            Tokens: {
                type: 'object',
                properties: {
                    accessToken: { type: 'string', description: 'JWT access token' },
                    refreshToken: { type: 'string', description: 'JWT refresh token' },
                },
            },
            AuthResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean', example: true },
                    data: {
                        type: 'object',
                        properties: {
                            user: { $ref: '#/components/schemas/User' },
                            tokens: { $ref: '#/components/schemas/Tokens' },
                            isNewUser: {
                                type: 'boolean',
                                description: 'Whether this is a new user (for OAuth flows)',
                            },
                        },
                    },
                },
            },
            UserPreferences: {
                type: 'object',
                properties: {
                    theme: {
                        type: 'string',
                        enum: ['light', 'dark', 'system'],
                        description: 'UI theme preference',
                    },
                    language: { type: 'string', description: 'Language preference (ISO 639-1 code)' },
                    notifications: {
                        type: 'object',
                        properties: {
                            email: { type: 'boolean', description: 'Email notifications enabled' },
                            push: { type: 'boolean', description: 'Push notifications enabled' },
                        },
                    },
                },
            },
            UserStats: {
                type: 'object',
                properties: {
                    totalRequests: { type: 'number', description: 'Total API requests made by user' },
                    lastActivity: { type: 'string', format: 'date-time', description: 'Last activity timestamp' },
                },
            },
            ApiResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean', description: 'Request success status' },
                    data: { type: 'object', description: 'Response data' },
                    message: { type: 'string', description: 'Response message' },
                },
            },
            ErrorResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean', example: false },
                    error: { type: 'string', description: 'Error message' },
                    details: { type: 'object', description: 'Additional error details' },
                },
            },
            HealthCheckResponse: {
                type: 'object',
                properties: {
                    status: {
                        type: 'string',
                        enum: ['ok', 'error'],
                        description: 'Health check status',
                    },
                    timestamp: { type: 'string', format: 'date-time', description: 'Health check timestamp' },
                    uptime: { type: 'number', description: 'Server uptime in seconds' },
                    database: {
                        type: 'object',
                        properties: {
                            connected: { type: 'boolean', description: 'Database connection status' },
                        },
                    },
                },
            },
            FlowDelta: {
                type: 'object',
                description: 'Options flow delta record',
                properties: {
                    timestamp: { type: 'string', format: 'date-time' },
                    underlying: { type: 'string', example: 'HDFCBANK' },
                    strike: { type: 'number', example: 920 },
                    optionType: { type: 'string', enum: ['CE', 'PE'] },
                    expiry: { type: 'string', format: 'date-time' },
                    volumeDelta: { type: 'number' },
                    oiDelta: { type: 'number' },
                    ivDelta: { type: 'number' },
                    volumePerMin: { type: 'number' },
                    buySellRatio: { type: 'number' },
                    moneyness: { type: 'string', enum: ['ITM', 'ATM', 'OTM'] },
                    signalType: {
                        type: 'string',
                        nullable: true,
                        enum: ['VOLUME_SPIKE', 'OI_BUILDUP', 'OI_UNWIND', 'IV_SPIKE', 'BUY_PRESSURE', 'PCR_SHIFT'],
                    },
                    isVolumeSpike: { type: 'boolean' },
                    isOiBuildup: { type: 'boolean' },
                    isOiUnwind: { type: 'boolean' },
                    isIvSpike: { type: 'boolean' },
                    isBuyPressure: { type: 'boolean' },
                },
            },
            FlowResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean' },
                    data: { type: 'array', items: { $ref: '#/components/schemas/FlowDelta' } },
                    total: { type: 'integer' },
                    hasMore: { type: 'boolean' },
                },
            },
            ChainStrike: {
                type: 'object',
                description: 'Option snapshot for a single strike',
                properties: {
                    strike: { type: 'number' },
                    optionType: { type: 'string', enum: ['CE', 'PE'] },
                    expiry: { type: 'string', format: 'date-time' },
                    openInterest: { type: 'number' },
                    totalVolume: { type: 'number' },
                    iv: { type: 'number' },
                    lastPrice: { type: 'number' },
                    buyQty: { type: 'number' },
                    sellQty: { type: 'number' },
                },
            },
            ChainResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean' },
                    data: {
                        type: 'object',
                        properties: {
                            underlying: { type: 'string' },
                            price: { type: 'number' },
                            timestamp: { type: 'string', format: 'date-time' },
                            strikes: {
                                type: 'array',
                                items: { $ref: '#/components/schemas/ChainStrike' },
                            },
                        },
                    },
                },
            },
            ChainSummary: {
                type: 'object',
                description: 'Aggregated chain summary with PCR, max pain, and OI/volume totals',
                properties: {
                    timestamp: { type: 'string', format: 'date-time' },
                    underlying: { type: 'string' },
                    underlyingPrice: { type: 'number' },
                    expiry: { type: 'string', format: 'date-time' },
                    ceTotalOi: { type: 'number' },
                    peTotalOi: { type: 'number' },
                    ceTotalVol: { type: 'number' },
                    peTotalVol: { type: 'number' },
                    pcrOi: { type: 'number' },
                    pcrVol: { type: 'number' },
                    maxPainStrike: { type: 'number' },
                    totalOi: { type: 'number' },
                    totalVolume: { type: 'number' },
                    pcrOiDelta: { type: 'number' },
                },
            },
            ChainSummaryResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean' },
                    data: { $ref: '#/components/schemas/ChainSummary' },
                },
            },
            FlowAlert: {
                type: 'object',
                description: 'Flow alert triggered by signal detection',
                properties: {
                    timestamp: { type: 'string', format: 'date-time' },
                    underlying: { type: 'string' },
                    strike: { type: 'number', nullable: true },
                    optionType: { type: 'string', enum: ['CE', 'PE'], nullable: true },
                    alertType: {
                        type: 'string',
                        enum: ['VOLUME_SPIKE', 'OI_BUILDUP', 'OI_UNWIND', 'IV_SPIKE', 'BUY_PRESSURE', 'PCR_SHIFT'],
                    },
                    severity: { type: 'string', enum: ['INFO', 'WARNING', 'CRITICAL'] },
                    message: { type: 'string' },
                    value: { type: 'number', nullable: true },
                    threshold: { type: 'number', nullable: true },
                },
            },
            AlertsResponse: {
                type: 'object',
                properties: {
                    success: { type: 'boolean' },
                    data: { type: 'array', items: { $ref: '#/components/schemas/FlowAlert' } },
                    total: { type: 'integer' },
                    hasMore: { type: 'boolean' },
                },
            },
        },
    },
    tags: [
        { name: 'Authentication', description: 'User authentication and authorization endpoints' },
        { name: 'Users', description: 'User profile and account management endpoints' },
        { name: 'Health', description: 'System health and monitoring endpoints' },
        {
            name: 'Options Flow',
            description: 'NSE options flow, chain snapshots, chain summary, and alert endpoints',
        },
    ],
    paths: {
        '/health': {
            get: {
                summary: 'Health check endpoint',
                tags: ['Health'],
                description: 'Returns the health status of the API and its dependencies',
                responses: {
                    200: {
                        description: 'System is healthy',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        status: { type: 'string', example: 'OK', description: 'Overall system status' },
                                        timestamp: { type: 'string', format: 'date-time', description: 'Health check timestamp' },
                                        uptime: { type: 'number', description: 'Server uptime in seconds' },
                                        memory: {
                                            type: 'object',
                                            properties: {
                                                rss: { type: 'number', description: 'Resident Set Size' },
                                                heapTotal: { type: 'number', description: 'Total heap size' },
                                                heapUsed: { type: 'number', description: 'Used heap size' },
                                                external: { type: 'number', description: 'External memory usage' },
                                            },
                                        },
                                        version: { type: 'string', description: 'Node.js version' },
                                        services: {
                                            type: 'object',
                                            properties: {
                                                api: { type: 'string', example: 'operational', description: 'API service status' },
                                                database: {
                                                    type: 'object',
                                                    properties: {
                                                        connected: { type: 'boolean', description: 'Database connection status' },
                                                        ping: { type: 'boolean', description: 'Database ping status' },
                                                        state: { type: 'number', description: 'MongoDB connection state' },
                                                        host: { type: 'string', description: 'Database host' },
                                                    },
                                                },
                                            },
                                        },
                                    },
                                },
                            },
                        },
                    },
                    503: {
                        description: 'System is degraded',
                        content: {
                            'application/json': {
                                schema: {
                                    type: 'object',
                                    properties: {
                                        status: { type: 'string', example: 'DEGRADED', description: 'Overall system status' },
                                        timestamp: { type: 'string', format: 'date-time', description: 'Health check timestamp' },
                                        services: { type: 'object', description: 'Service status details' },
                                    },
                                },
                            },
                        },
                    },
                    500: errorResponse,
                },
            },
        },
        '/api/auth/register': {
            post: {
                summary: 'Register a new user',
                tags: ['Authentication'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UserRegistrationRequest' },
                        },
                    },
                },
                responses: {
                    200: {
                        description: 'User registered successfully',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/AuthResponse' },
                            },
                        },
                    },
                    400: { ...errorResponse, description: 'Validation error or user already exists' },
                },
            },
        },
        '/api/auth/login': {
            post: {
                summary: 'Login with email and password',
                tags: ['Authentication'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/LoginRequest' },
                        },
                    },
                },
                responses: {
                    200: {
                        description: 'Login successful',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/AuthResponse' },
                            },
                        },
                    },
                    401: { ...errorResponse, description: 'Invalid credentials' },
                },
            },
        },
        '/api/auth/google': {
            post: {
                summary: 'Sign in with Google ID token',
                tags: ['Authentication'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/GoogleSignInRequest' },
                        },
                    },
                },
                responses: {
                    200: {
                        description: 'Google sign-in successful',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/AuthResponse' },
                            },
                        },
                    },
                    400: { ...errorResponse, description: 'Invalid Google ID token' },
                },
            },
        },
        '/api/auth/apple': {
            post: {
                summary: 'Sign in with Apple ID token',
                tags: ['Authentication'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/AppleSignInRequest' },
                        },
                    },
                },
                responses: {
                    200: {
                        description: 'Apple sign-in successful',
                        content: {
                            'application/json': {
                                schema: { $ref: '#/components/schemas/AuthResponse' },
                            },
                        },
                    },
                    401: { ...errorResponse, description: 'Invalid Apple ID token' },
                },
            },
        },
        '/api/auth/google/oauth': {
            get: {
                summary: 'Initiate Google OAuth flow',
                tags: ['Authentication'],
                description: 'Redirects to Google OAuth consent screen',
                responses: {
                    302: { description: 'Redirect to Google OAuth' },
                },
            },
        },
        '/api/auth/google/callback': {
            get: {
                summary: 'Google OAuth callback',
                tags: ['Authentication'],
                description: 'Handles Google OAuth callback and redirects to frontend',
                parameters: [
                    {
                        in: 'query',
                        name: 'code',
                        required: true,
                        schema: { type: 'string' },
                        description: 'Authorization code from Google',
                    },
                    {
                        in: 'query',
                        name: 'state',
                        schema: { type: 'string' },
                        description: 'State parameter for CSRF protection',
                    },
                ],
                responses: {
                    302: { description: 'Redirect to frontend with authentication result' },
                },
            },
        },
        '/api/auth/refresh': {
            post: {
                summary: 'Refresh access token',
                tags: ['Authentication'],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/RefreshTokenRequest' },
                        },
                    },
                },
                responses: {
                    200: {
                        description: 'Token refreshed successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    allOf: [
                                        { $ref: '#/components/schemas/ApiResponse' },
                                        {
                                            type: 'object',
                                            properties: {
                                                data: {
                                                    type: 'object',
                                                    properties: {
                                                        tokens: { $ref: '#/components/schemas/Tokens' },
                                                    },
                                                },
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    },
                    401: { ...errorResponse, description: 'Invalid refresh token' },
                },
            },
        },
        '/api/auth/logout': {
            post: {
                summary: 'Logout user',
                tags: ['Authentication'],
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { ...apiResponse, description: 'Logged out successfully' },
                    401: { ...errorResponse, description: 'Unauthorized' },
                },
            },
        },
        '/api/auth/me': {
            get: {
                summary: 'Get current user information',
                tags: ['Authentication'],
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: 'User information retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    allOf: [
                                        { $ref: '#/components/schemas/ApiResponse' },
                                        {
                                            type: 'object',
                                            properties: {
                                                data: {
                                                    type: 'object',
                                                    properties: {
                                                        user: { $ref: '#/components/schemas/User' },
                                                    },
                                                },
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    },
                    401: { ...errorResponse, description: 'Unauthorized' },
                },
            },
        },
        '/api/auth/api-key/generate': {
            post: {
                summary: 'Generate API key for user',
                tags: ['Authentication'],
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: 'API key generated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    allOf: [
                                        { $ref: '#/components/schemas/ApiResponse' },
                                        {
                                            type: 'object',
                                            properties: {
                                                data: {
                                                    type: 'object',
                                                    properties: {
                                                        apiKey: { type: 'string', description: 'Generated API key' },
                                                    },
                                                },
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    },
                    401: { ...errorResponse, description: 'Unauthorized' },
                },
            },
        },
        '/api/auth/api-key': {
            delete: {
                summary: 'Revoke user API key',
                tags: ['Authentication'],
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { ...apiResponse, description: 'API key revoked successfully' },
                    401: { ...errorResponse, description: 'Unauthorized' },
                },
            },
        },
        '/api/users/profile': {
            get: {
                summary: 'Get user profile',
                tags: ['Users'],
                security: [{ bearerAuth: [] }],
                responses: {
                    200: {
                        description: 'User profile retrieved successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    allOf: [
                                        { $ref: '#/components/schemas/ApiResponse' },
                                        {
                                            type: 'object',
                                            properties: {
                                                data: {
                                                    type: 'object',
                                                    properties: {
                                                        user: { $ref: '#/components/schemas/User' },
                                                    },
                                                },
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    },
                    404: { ...errorResponse, description: 'User not found' },
                    401: { ...errorResponse, description: 'Unauthorized' },
                },
            },
            put: {
                summary: 'Update user profile',
                tags: ['Users'],
                security: [{ bearerAuth: [] }],
                requestBody: {
                    required: true,
                    content: {
                        'application/json': {
                            schema: { $ref: '#/components/schemas/UserUpdateRequest' },
                        },
                    },
                },
                responses: {
                    200: {
                        description: 'Profile updated successfully',
                        content: {
                            'application/json': {
                                schema: {
                                    allOf: [
                                        { $ref: '#/components/schemas/ApiResponse' },
                                        {
                                            type: 'object',
                                            properties: {
                                                data: {
                                                    type: 'object',
                                                    properties: {
                                                        user: { $ref: '#/components/schemas/User' },
                                                    },
                                                },
                                            },
                                        },
                                    ],
                                },
                            },
                        },
                    },
                    400: { ...errorResponse, description: 'Validation error' },
                    401: { ...errorResponse, description: 'Unauthorized' },
                },
            },
        },
        '/api/users/account': {
            delete: {
                summary: 'Delete user account',
                tags: ['Users'],
                security: [{ bearerAuth: [] }],
                responses: {
                    200: { ...apiResponse, description: 'Account deleted successfully' },
                    401: { ...errorResponse, description: 'Unauthorized' },
                },
            },
        },
    },
};
