# 🌀 Налаштування системи порталів

## 📋 Швидке налаштування

### 1. Створіть PortalManager (один на сцену)
1. Створіть порожній об'єкт, назвіть його `PortalManager`
2. Додайте компонент `PortalManager`
3. Налаштуйте:
   - **Teleport Mode**: `"random"` або `"cycle"`
   - **Teleport Cooldown**: `1.0` секунди (запобігає циклам)

### 2. Створіть портали
Для кожного порталу:

1. **Створіть об'єкт порталу** (наприклад, `Portal_A`, `Portal_B`)
2. **Додайте Physics Collider**:
   - Type: `Box` (або інша форма)
   - **✅ Увімкніть `Is Trigger = true`**
3. **Додайте компонент `PortalZone`**:
   - **Trigger**: призначте Physics Collider
   - **Portal ID**: унікальна назва (`"portal_A"`, `"portal_B"`)
   - **Portal Mode**: `"network"` (для роботи з PortalManager)
   - **Teleport Offset**: відстань перед порталом (за замовчуванням 1.0 метр)

### 3. Налаштуйте бокси
Для кожного боксу:
1. **Назва об'єкта** має містити слово `"box"`
2. **Physics Body** компонент для фізики
3. **Physics Collider** для колізій
4. **Interactable** + **InteractableManipulation** для drag

## 🎮 Режими роботи

### Network Mode (Рекомендовано)
```
Portal Mode: "network"
```
- Усі портали автоматично пов'язані через PortalManager
- Можна вибрати `random` або `cycle` режим телепортації

### Direct Mode
```
Portal Mode: "direct"
Direct Target: [конкретний об'єкт]
```
- Портал телепортує тільки до одного конкретного об'єкта

## ⚙️ Налаштування PortalManager

- **`random`**: телепорт до випадкового порталу
- **`cycle`**: телепорт по черзі (A→B→C→A...)
- **Cooldown**: захист від нескінченних циклів

## 🐛 Траблшутинг

### Не працює телепортація?
1. ✅ `Is Trigger = true` у Physics Collider
2. ✅ Портали зареєстровані в PortalManager
3. ✅ Назва боксу містить "box"

### Безкінечний цикл?
- Збільшіть `Teleport Cooldown` у PortalManager

### Бокс повертається назад?
- Система автоматично припиняє drag перед телепортацією
