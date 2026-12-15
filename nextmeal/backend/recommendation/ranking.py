"""Rank eligible recipes only, using stock left after earlier meals."""
from datetime import date
from app.workspace import stock_for_meal, usable
from app.ingredient_names import stock_keys


def order_candidates(items, workspace, conditions, slot, meal_id, preferred):
    day = conditions['target_date']
    target = date.fromisoformat(day)
    keys = stock_keys(workspace['ingredients'])
    favored = {keys.get(i) for i in preferred}
    urgent = {}
    for lot in stock_for_meal(workspace, day, slot, meal_id):
        expiry = lot.get('expires_on')
        if expiry and usable(lot, day) and 0 <= (date.fromisoformat(expiry)-target).days <= 3:
            key = keys.get(lot['ingredient_id'])
            if key and key[1] == lot.get('unit'):
                urgent[key] = min(expiry, urgent.get(key, expiry))
    recent = {m['recipe']['name'] for m in workspace.get('meals', [])
              if m.get('status') in ('planned', 'cooked') and m.get('id') != meal_id
              and 0 <= (target-date.fromisoformat(m['date'])).days <= 3 and m.get('recipe')}
    def value(item):
        parts = item['ingredients']
        coverage = sum(min(1, max(0, p['available'] or 0)/p['required'])
                       for p in parts if p['required']) / max(1, len(parts))
        held = [p for p in parts if (p['available'] or 0) > 0]
        soon = [(urgent[keys[p['ingredient_id']]], p['name']) for p in held
                if keys.get(p['ingredient_id']) in urgent]
        extra = len(item['missing'])
        speed = max(0, 1-(item.get('minutes') or 0)/(conditions.get('max_minutes') or 60))
        points = (35*coverage + 25*bool(soon) + 20/(1+extra)
                  + 10*speed + 10*(item['name'] not in recent))
        notes = []
        if soon:
            expiry, name = min(soon)
            notes.append(f"{expiry[5:].replace('-', '/')}까지인 {name} 활용")
        if not extra:
            notes.append('추가 구매 없이 조리 가능')
        elif held:
            notes.append(f'보유 재료 {len(held)}종 활용')
        else:
            notes.append(f'준비할 재료 {extra}종')
        item['reason'] = ' · '.join(notes)
        item['match_score'] = round(points, 2)
        return (any(keys.get(p['ingredient_id']) in favored for p in held), points)
    items.sort(key=value, reverse=True)
    return items
