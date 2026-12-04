import { describe, expect, it } from 'vitest';
import { converterBySlug, converters } from './converters';

describe('converter FAQ coverage', () => {
  it('gives every popular converter specific FAQ beyond the shared generic pair', () => {
    const popularTools = converters.filter((tool) => tool.popular);

    expect(popularTools.length).toBeGreaterThan(0);

    for (const tool of popularTools) {
      expect(tool.faq.length, `${tool.slug} should have specific FAQ entries`).toBeGreaterThan(2);
    }
  });

  it('keeps reviewed tool FAQ mapped to the matching converter in both locales', () => {
    const jsonFormatter = converterBySlug.get('json-formatter')!;
    const base64Encode = converterBySlug.get('base64-encode')!;

    for (const locale of ['en', 'he'] as const) {
      const jsonQuestions = jsonFormatter.faq.map((item) => item.question[locale]);
      const base64Questions = base64Encode.faq.map((item) => item.question[locale]);

      expect(jsonQuestions).toContain(
        locale === 'en' ? 'Does the JSON formatter also validate my JSON?' : 'האם מעצב ה־JSON גם מאמת את ה־JSON שלי?'
      );
      expect(jsonQuestions).not.toContain(
        locale === 'en' ? 'Which text case formats does this converter show?' : 'אילו פורמטי אותיות הכלי הזה מציג?'
      );
      expect(base64Questions).toContain(
        locale === 'en' ? 'Can this Base64 encoder handle Hebrew and Unicode text?' : 'האם מקודד Base64 הזה תומך בעברית ובטקסט Unicode?'
      );
      expect(base64Questions).not.toContain(
        locale === 'en' ? 'What does the discount calculator return?' : 'מה מחזיר מחשבון ההנחה?'
      );
    }
  });
});
