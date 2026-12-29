# Tezkor Bellashuv

10-sinf informatika darsi uchun interaktiv oʻyin. Ikki oʻquvchi navbat bilan elektron jadvallar mavzusidagi savolga javob beradi: aralashtirilgan soʻzlarni sichqoncha bilan sudrab, toʻgʻri tartibga keltiradi. Eng tez toʻplagan gʻolib boʻladi.

## Qanday oʻynaladi

1. Bosh ekranda sinf tanlanadi, oʻquvchilar tasodifiy juftliklarga boʻlinadi.
2. Birinchi oʻquvchi **Boshlash** tugmasini bosadi: savol chiqadi va vaqt ketadi.
3. Soʻzlar toʻgʻri tartibga kelishi bilan vaqt avtomatik toʻxtaydi, navbat ikkinchi oʻquvchiga oʻtadi.
4. **Keyingi juftlik** tugmasi keyingi ishtirokchilarni chaqiradi.
5. Oxirgi juftlikdan keyin natijalar jadvali vaqt boʻyicha saralanib chiqadi.

## Ishga tushirish

Oʻrnatish shart emas. Repozitoriyni yuklab oling va `index.html` ni brauzerda oching:

```bash
git clone https://github.com/Anvar4/informatika_method.git
```

Soʻzlar sichqoncha bilan sudraladi, shuning uchun kompyuter yoki interaktiv doska tavsiya etiladi.

## Oʻz sinfingizga moslash

Barcha maʼlumot `script.js` faylining boshida:

- `classData`: sinflar va ishtirokchilar roʻyxati
- `questionBank`: savol (`prompt`) va javob (`answer`)

```js
{
	prompt: 'Excel formulasi qaysi belgi bilan boshlanadi?',
	answer: 'Excel formulasi tenglik belgisi bilan boshlanadi',
}
```

Javob kamida ikki soʻzdan iborat boʻlsin. Loyihani ochiq joylasangiz, `classData` ga oʻquvchilarning haqiqiy ism-familiyasi oʻrniga taxallus yozing.

## Texnologiyalar

HTML, CSS va JavaScript. Kutubxona ishlatilmagan.
