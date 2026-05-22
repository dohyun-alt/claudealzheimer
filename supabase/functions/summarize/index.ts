import { serve } from 'https://deno.land/std@0.177.0/http/server.ts';
import Anthropic from 'https://esm.sh/@anthropic-ai/sdk@0.27.0';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const { transcript } = await req.json();

    if (!transcript || transcript.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: '텍스트가 비어있습니다' }),
        {
          status: 400,
          headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        }
      );
    }

    const anthropic = new Anthropic({
      apiKey: Deno.env.get('CLAUDE_API_KEY'),
    });

    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 200,
      messages: [
        {
          role: 'user',
          content: `다음은 어르신이 녹음한 음성을 텍스트로 변환한 내용입니다.
이 내용을 가족들이 쉽게 이해할 수 있도록 1-2문장으로 따뜻하게 요약해주세요.
핵심 감정이나 중요한 기억을 포착해주세요.

녹음 내용:
${transcript}

요약:`,
        },
      ],
    });

    const summary = message.content[0].type === 'text'
      ? message.content[0].text
      : '';

    return new Response(
      JSON.stringify({ summary }),
      {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  } catch (error) {
    console.error('요약 생성 오류:', error);
    return new Response(
      JSON.stringify({ error: '요약 생성에 실패했습니다' }),
      {
        status: 500,
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      }
    );
  }
});
