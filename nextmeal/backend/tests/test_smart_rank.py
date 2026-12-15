import unittest
from unittest.mock import patch
from recommendation.gpt import recommend_with_gpt
from test_recommendation import workspace, TODAY


class LocalRank(unittest.TestCase):
    def test_expiry_and_alternatives(self):
        w = workspace()
        w['inventory'][0]['expires_on'] = '2026-11-19'
        with patch('openai.OpenAI') as api:
            result = recommend_with_gpt(w, '오늘 저녁 추천해 줘', today=TODAY, local_only=True)
            api.assert_not_called()
        self.assertEqual(result['recommendations'][0]['recipe_id'], 'egg_rice')
        self.assertIn('11/19', result['recommendations'][0]['reason'])
        self.assertEqual(len(set(x['recipe_id'] for x in result['recommendations']+result['alternatives'])),3)

    def test_recent_repeat(self):
        w = workspace()
        w['meals'] = [dict(id='prior', recipe={'name':'밥만 먹기'}, date='2026-11-17', status='cooked', slot='lunch')]
        result = recommend_with_gpt(w, today=TODAY, local_only=True)
        self.assertEqual(result['recommendations'][0]['recipe_id'],'onion_rice')
