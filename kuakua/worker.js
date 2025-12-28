/**
 * Cloudflare Workers 后端 - 夸夸思琪 API
 *
 * 部署步骤:
 * 1. npm install -g wrangler
 * 2. wrangler login
 * 3. wrangler kv:namespace create COMPLIMENTS
 * 4. 在 wrangler.toml 中配置 KV 绑定
 * 5. wrangler deploy
 */

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const corsHeaders = {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    // CORS 预检
    if (request.method === 'OPTIONS') {
      return new Response(null, { headers: corsHeaders });
    }

    // API 路由
    if (url.pathname === '/api/compliments') {
      // GET - 获取所有夸夸话
      if (request.method === 'GET') {
        return handleGetAll(env, corsHeaders);
      }
      // POST - 添加新的夸夸话
      if (request.method === 'POST') {
        return handleAdd(request, env, corsHeaders);
      }
    }

    if (url.pathname === '/api/compliments/random') {
      // GET - 获取随机一条
      if (request.method === 'GET') {
        return handleGetRandom(env, corsHeaders);
      }
    }

    // DELETE - 删除一条
    if (url.pathname.startsWith('/api/compliments/') && request.method === 'DELETE') {
      const id = url.pathname.split('/').pop();
      return handleDelete(id, env, corsHeaders);
    }

    // 404
    return new Response('Not Found', { status: 404, headers: corsHeaders });
  }
};

/**
 * 获取所有夸夸话
 */
async function handleGetAll(env, corsHeaders) {
  try {
    const data = await env.COMPLIMENTS.get('all', { type: 'json' });
    const ids = data || [];

    const compliments = [];
    for (const id of ids) {
      const item = await env.COMPLIMENTS.get(`item:${id}`, { type: 'json' });
      if (item) {
        compliments.push(item);
      }
    }

    return jsonResponse(compliments, corsHeaders);
  } catch (error) {
    return jsonResponse({ error: error.message }, corsHeaders, 500);
  }
}

/**
 * 获取随机一条夸夸话
 */
async function handleGetRandom(env, corsHeaders) {
  try {
    const data = await env.COMPLIMENTS.get('all', { type: 'json' });
    const ids = data || [];

    if (ids.length === 0) {
      return jsonResponse({ error: 'No compliments found' }, corsHeaders, 404);
    }

    const randomId = ids[Math.floor(Math.random() * ids.length)];
    const compliment = await env.COMPLIMENTS.get(`item:${randomId}`, { type: 'json' });

    if (!compliment) {
      return jsonResponse({ error: 'Compliment not found' }, corsHeaders, 404);
    }

    return jsonResponse(compliment, corsHeaders);
  } catch (error) {
    return jsonResponse({ error: error.message }, corsHeaders, 500);
  }
}

/**
 * 添加新的夸夸话
 */
async function handleAdd(request, env, corsHeaders) {
  try {
    const body = await request.json();
    const { content, createdBy = 'user' } = body;

    if (!content || content.trim() === '') {
      return jsonResponse({ error: 'Content is required' }, corsHeaders, 400);
    }

    if (content.length > 200) {
      return jsonResponse({ error: 'Content too long (max 200 characters)' }, corsHeaders, 400);
    }

    // 生成唯一 ID
    const id = Date.now().toString(36) + Math.random().toString(36).substr(2);
    const compliment = {
      id,
      content: content.trim(),
      createdBy,
      createdAt: Date.now()
    };

    // 保存到 KV
    await env.COMPLIMENTS.put(`item:${id}`, JSON.stringify(compliment));

    // 更新 ID 列表
    const data = await env.COMPLIMENTS.get('all', { type: 'json' }) || [];
    data.push(id);
    await env.COMPLIMENTS.put('all', JSON.stringify(data));

    return jsonResponse(compliment, corsHeaders, 201);
  } catch (error) {
    return jsonResponse({ error: error.message }, corsHeaders, 500);
  }
}

/**
 * 删除一条夸夸话
 */
async function handleDelete(id, env, corsHeaders) {
  try {
    // 检查是否存在
    const item = await env.COMPLIMENTS.get(`item:${id}`, { type: 'json' });
    if (!item) {
      return jsonResponse({ error: 'Not found' }, corsHeaders, 404);
    }

    // 删除项目
    await env.COMPLIMENTS.delete(`item:${id}`);

    // 从 ID 列表中移除
    const data = await env.COMPLIMENTS.get('all', { type: 'json' }) || [];
    const filtered = data.filter(itemId => itemId !== id);
    await env.COMPLIMENTS.put('all', JSON.stringify(filtered));

    return jsonResponse({ success: true }, corsHeaders);
  } catch (error) {
    return jsonResponse({ error: error.message }, corsHeaders, 500);
  }
}

/**
 * 返回 JSON 响应
 */
function jsonResponse(data, headers, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      ...headers,
      'Content-Type': 'application/json'
    }
  });
}
