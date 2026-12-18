import { createHash, createDecipheriv, hkdfSync } from 'node:crypto';

// Encrypted notes only. The 100-bit random access codes are never committed.
const records = {
  "5938029c6ae743724b8c8d624660478f32cb4641980ec34a93a43d9ff2cf21db": [
    "Y0ya8Kah5Sn6zYAlt/De8Q==",
    "Gp+PJQ3GfmN25KGr",
    "jYWfAMOPwdzynBwW5ywe/Q==",
    "fdYWj4Jt2iLGYBgtd5N2FH9GXsqwbHN7gmEovHQnw2IWKBWKasnmzOC4Od32LGEvMxuKwlH8AYLxeuSnqSX6BY+f0bTEJn1Ta/wJmACJY/Xl0adqC/tSQpvIORTx5bldVhTa+rrpZa7GU3DMh1qlm8DcoE+OEa71q+VDuhGm2ZLY4c3HcCat1cmJo2FHcopOUABVYpIVQBH9JcMUbCG4cHLGP+tbP3SCqh2v/WUW8BX48fTmG7vKwKHF32r9ohTGxYb4yUWOLkGgHiqGVLOsqcwyGEwNAdAyIYht55TkOItbhUONWuqMHOG/c2GLHB/kz49aCAQEng=="
  ],
  "aa4ba3d830ca8846709483492e64296f695ad96bb3339b9bdb1b5b47aedac654": [
    "8FS/uR8+g8uo0ajyB3i+KQ==",
    "A3zMQ9TVMzMu8uRR",
    "yTaIcFaHIc3DLirLm57Z9g==",
    "Xr1i0pkj/UogJmXNHHMNEEVnOftmAMIvP2KpdoAeAHGqWOUXk+fI5rosVCBp2f3einqom48iAJSy48A1CJGmJ6bR6OE30vbVaaJ1i/017V46WOyJaE+6D/DOnvFTPkppbWkqoITuNsWgicsxH9GQ3429pg4hHorKJlpj0C0Hf8M9VtskQHSo9lb3xso2vLVqacJE/ai9E+bm+2ZU4S/OwBEWGov5/SreIrwKgk9ztcsv+NPRrh8FbhhcyNa64gyTT6ZylNcmG251OrFUOESWCeLgyWyeotJ37hcjGgIprOUQCatCb9kx303YmjdlApD1wxjwfyA3rqUUzIosZw=="
  ],
  "53951db8b9c6e6cbdd12645a2d05ff4330ffd1f4bf952e6de7ab074afdacc334": [
    "z0qM4Q8/D8XDpcYFs6Xolw==",
    "tkDEFBrY1ShI3JiD",
    "hxaTEdMhjHmbT5zwVeNNVQ==",
    "S6ocELEQk+I2SLYDZIAzYb8vMZIaEN/aIUSxVjY8L1ghTvcMvmJiEPkMyZYIyjyBAx+bH4EOIutvo1OWyf4DnEMUZRdWuDTy96n7sCyQ10dNjwzBNU7AAfsc4I+yuTbuRw7qwSAwdMNbwE+ZxNXra5j4XGvYSyh1J5DKs5k0ghvgXp1UCJQvyvJ0HXUyJ2Kt2ujdeDTYukO5TZlu9h2NL4ywOt9coMuf6bwwKPPm5DNliiU12wY3+RUihcgE02wW3rr0V3Qw1vaS9575RXqVuU/329vSQVq/+bjMRO7T1ezX9JuZ7/0+g7PYWzRBX/d9B1hiL6sYouEpx9sHVQ=="
  ],
  "701afcd70b96169c938ac5461ec9042e4bbf6a369b15e243f24e700e537adda3": [
    "HmZdH/T5ObSt0AQ5+Nk92A==",
    "EGmq+sUWIRpWHywW",
    "8Na5pOAO/imW/YQyOdNOqQ==",
    "HMubiRXQbXh4NU9G+wbpOn5RRwyG4e7JUEy1Fm4jvuXjGuenRdqO6H9NinNXAn7hhIhHSUTB49Y4o8eHE5rw7JU0lULU3tkxtKm9cg8y24pjDsOxcP7Gtc4CreSGeaXfRBztIvZWgvSLmhVMrWmi8sX6oUYnUvr7/Vcgs06fjUvNmKpD2PW1N2twKq5XoG7O20N3uogUCuiOtqMPYrmL/BaxhXDoH7BEWfzV/LzSPUfRcVla/XQQlyCvSLhzkXU2hyvMGoPDTZUJUh5YiMVzAtHF0ZqmmtNg7OzGGtDNtfQj3AllL4awu+ya5Eo/zVzPQ4sx288="
  ],
  "a2f09debc4521d7c42ec619f43d4fca81da6e52fb31da939d9f079c1fca384c1": [
    "gjCPPOhXh4HIoQrWyQZTIg==",
    "xgBge5bHVO7/jopj",
    "II/M2mEWoANDgjCP7dWpbg==",
    "QEuMD1CDs5VDlGw4cvDtgE4G7QBsbNUPFZYO1TDM9bhgHykLNMTfaJG9nl/vmkEwtVzTxH3uYeYa+xI7YAA0BS2U5+URtx5vsILApkMmQl8jV7N8s8Tm06wjHuWd26mj56dzgHygW6U1cWzpKjlfbmFphjokL+okjTmGpLwoXTrAV6uJcTWQH6g1MIAhBsBMSxayCacP9uoBnHCSrW0016g/5FIdKPQeI4hz2Lr1EGbKTCPdj83rlPGVxblh6MKtBgi7cpyPyEUo30N5dHLKTjCUyNhhAL0lfvMRcOEUxYBYSDV+G+w0ejLTxDZc3B921FmzO2lBvQ=="
  ],
  "4b9153df4769cb66acf604c24bc33207ad13aba021d3d83bbf94e97765e45161": [
    "r1CtpCBT8m83K1tKbib+BA==",
    "4xth9z2rYFK+ALv9",
    "fXSGwN+3D7xCm0nCcHXUKg==",
    "zHsylmLz1p4A9huSTRPiHD5TvBZYMny+x61yjSGuVtu4mnUPWi9Z16i5JRwOOBQU65L6v5XTv26zia00BdE6+6EIIkIlosIduMCaXUZ5k0ICGC1V+AEQ3T5qwBh6VyFtFB3nre7cScWAKjfIgWWId8j1+tj3TqRzUH2VSJGWWTDypD6vfg2KCYq3kSbmjfS0RBl55T0u2HoKaJCzcCrbUHE9tDdpqFa/ovuC9jbAlm8az4hnHV9xTyGvIHCbB5q+V4Uht+PGuzwTSi99x0+s7+ybLJZnC6S47E045ScgdcuhsYXIa9CjqnzZRnfulnG4"
  ],
  "3be818446d739f39bb825cdebfbefa5cf5b2afbf4be77cc77f782564cee09d93": [
    "A5TIoLRyLEPJHGV7fHhLPw==",
    "L867PyxQlTUO+I41",
    "HxLDPQoqRrGSOBIwik8nVA==",
    "0n2SClrw938uzUVGLZ9SazfAHjG7N4E84/jkFruZgqcFOc5jEbT4l9RZs1Uq8YVPrwCCVNg7/hwKizGGJJ09ZhlkFJp6AW5jzBQehOWrZ3LEwconSKdt7jKnH/t8rMDrrZ9LlJbRwDFggWQIlbW0aDOZ46X/J+rj/KEU47oMQCANRp2aBSrZvq9UBtLO2WUFr14lKyYgxq0OJIdgRinsZAeptAkXm3+tE8HiCId5YjctrOWo4yPqPmrooJtBZuA6Vy+Vc0eExst3tUvcJWMhVdxHkB/8KPVfXRSFcmz58KL/M6vai67ywxbEyG/m"
  ],
  "bddfc80d1339ff140af210ca771ef54d571f0f92b4c37382092dce36d875a930": [
    "fjj5Cd4wPJKNEmslQXknFA==",
    "jPJvFS0rtTVTkSdd",
    "UFGwTmf9u22HI+aWBiQb2A==",
    "qtu8+qBTtawldXxaB42W6eUj9sEoC0a+ECSn3qZxLqjiPO7vwiB2nl3KcJRAie7kJLNJ54SvSzgwQscKS6x79bzGGTe1wWiQE69Terkguj9Ufrquqp90tUoUxO4BWyk0wmpCOoPQtsRFvueBAZQ9u603zz9bzaJUxEQ+IAtvoAcW4v2NclDmCG1i1yR6PemwGCAG8iz3T4AaufnxH66TQ5DLq711wmXgWJUs7/WVrC6cb9HXCPUXiTD9LxKTsc5zBJYobeaJw6qe7vm4m2IrAWCxeU8U2pLGwsUbqQIHKJ3NoLZzJ51jGw63ZYUQhzAP0gnjiJjgV5nO48Lwjx8CzbcI"
  ],
  "f7f253170f5a4ca6cae8ad2aa86141ccdcb347182f4e05a3ee15522ff08171c3": [
    "7eOXEq89pTcPZlay49vk6A==",
    "dlgIZBvmZ5ozpM4d",
    "Gwk/1rkvlshVeRaYX3IJSA==",
    "NVq1ZFuLo98wEroYyBJF9u3JNc1W8YpZfn5Tjl8h6QZsZUCU6CNw/TeQFreVRmImeDV/k/HblTC7i7Xkhzxjywwc0bZkFuguRHjHqAxdju+jq4csc9aiU0Bho7rZ73z4LVGf9YQHqR1Vut4KVoIWmvZccU3vV4cIG07vXYQi1GAx/wvC9k02BETTOdO+wslCmeB3IG4Cgikv9wNwx+al+MvCJaMJMj3mgQtRnDutP5UCYx3GvXKAHWzTX74cQTJrGS5JwL++scUdnYMiT6xuXzCcajYuHZvcz1xmNlq3EZx97ez10MhAbEdT25jgufmVW3Tg6jkUuRlsZLePrvQupVyJ9vGw8Do3EAP5xr5WagLDBflABaeewEBKVC7BA9Wpl7eH8/DPVdlRksKR9TdaTNqiX2KZzJ63n1bdOd1gW8d3xCmM9lUk6lCpl3Js7Mam8f/4IpQjaef2MVsbqHj3UtHL765nF5cK2HJ2FQ=="
  ],
  "a76b43446c2a4fec5d8b79c98e2c87d9f673ab875d3b9c80ea5d84845bb128cf": [
    "xNzxGC2il7mxKP1axD1U9g==",
    "gZtaLkoT7KCf85vz",
    "Xo+pCax9hmCou6y39xJBOQ==",
    "I19Uwmk8Hm2PvY/cnEQSjXPNf/FR5au2JdnDUz2Fynik/X9nWsk1ztH0fqkE7BQjFkUUkk+nnDmKQb+hr1NEOsyLWPtAzbFGfNacpRuphJ/fFcAnpXpE1uQNGkx1MDr7vq8KACW3G2bTjQgW73jZNuEe+iSuR81hcT1UFojtFv6FlkowgzzBGiM07M/v61TXIelf/Q6V0UmsxkX4Hvq++EM6o5cg2D+0HjM+DPXlzuAfUpI37HfG3miuWXHz5UmiNl7OeGAEiR2DR8c7EY/FP4fkudQ6RUbT0hGUq+Hzi2MbxWAEyH7xW3nfXF2v"
  ],
  "b1da8f8c3eb015ff066c48ee96b6c00cc67b2c1d40bd8c1dd3e7b9efefbaa151": [
    "A3SHtWtVGJmFsdsWlXokoA==",
    "ngob34Azh46e+oqF",
    "TXLJRn5r+YiGHO5gOVxjeA==",
    "8+JuDzebhjZ2kdoHfkbBSa9HUONGMpbia8F0ULytxToV+0ypOlnuGfbkEM6TG/xNpPoPYctwR6MUj+G/xCilJBDe+V8uYkopKyY4Z7CJ0tdHGgnnhn5zNXDzLFkWeSq3PI9mYhJeb6rgfA1V9b+s3li0gPnX27xAhg8i4U9NexDzO+B1uNgoYqTaKGpd0mLX+mrBvYullsBTpS5K07F+Vwd+hEMqjGycq9mmwIrtztAdqsqkC7i3XAgQb6sPoNok96qzdv66cKRh6ujUv33EgZi9Jjf60VsdNylLmlrTIW+ZkkYu3Gz7ea/fLgAeaYgN+1kdLZD8gFL3bs6epgbNASLkfbpPBiDHyhHmYm3FvN+CwORTGcT0q3KNtIIfmPjBqiMXnHFs4Du3HVYLEzrGTN7koU4m/vr61NHrrbYghzWoUzwFzyDqHSVkqEVofFDVsnI3vgHhPPaFex9e4qCjwwg="
  ]
};

const response = (status, data) => new Response(JSON.stringify(data), {
  status,
  headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store, max-age=0', 'X-Content-Type-Options': 'nosniff' }
});

export default {
  async fetch(request) {
    if (request.method !== 'POST') return response(405, { error: 'Method not allowed' });
    const wrong = () => response(401, { error: 'Incorrect code' });
    try {
      if (Number(request.headers.get('content-length') || 0) > 1024) return response(400, { error: 'Invalid request' });
      const body = await request.text();
      if (body.length > 1024) return response(400, { error: 'Invalid request' });
      const { code } = JSON.parse(body);
      if (typeof code !== 'string' || code.length > 64) return wrong();
      const raw = code.toUpperCase().replace(/[\s-]/g, '');
      if (!/^[ABCDEFGHJKLMNPQRSTUVWXYZ23456789]{20}$/.test(raw)) return wrong();
      const index = createHash('sha256').update('christmas-index-v1:' + raw).digest('hex');
      if (!Object.hasOwn(records, index)) return wrong();
      const [salt, iv, tag, encrypted] = records[index].map(s => Buffer.from(s, 'base64'));
      const key = hkdfSync('sha256', Buffer.from(raw), salt, 'christmas-note-v1', 32);
      const decipher = createDecipheriv('aes-256-gcm', key, iv);
      decipher.setAuthTag(tag);
      const plaintext = Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8');
      const note = JSON.parse(plaintext);
      return response(200, { name: note.name, message: note.message });
    } catch {
      return wrong();
    }
  }
};
