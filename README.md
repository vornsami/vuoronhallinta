# Vuoronhallinta

Tämä on selaimessa toimiva vuorojenhallintajärjestelmän demo, joka auttaa työnjohtoa hallinnoimaan työntekijöiden vuoroja ja lomia.
Selaimesta demoa voi katsella täältä: https://vornsami.github.io/vuoronhallinta/

Sovellus mahdollistaa vuorojen luomisen, työntekijöiden lisäämisen, sekä asettaa annetut vuorot kalenteriin. Suunnittelussa pyrin keskittymään käytettävyyteen.
Vuorot, kohteet ja sijainnit ovat helposti käsiteltävissä korteissa, jotka kuitenkin antavat paljon informaatiota käyttäjälle. 

Demosta puuttuu tiettyjä kriittisiä ominaisuuksia oikeasti toiminnalliseen sovellukseen, jotka tulisi kehittää seuraavaksi. Tärkein lienee sivun backend ja tietokantayhteys. Pyrin strukturoimaan sovelluksen kuitenkin niin, että näiden lisääminen olisi mahdollisimman suoraviivaista. Ominaisuudet, kuten 
Ohjelma on testattu suurilta osin käsin. Testit olisi automatisoitavissa esimerkiksi Cypressin avulla, ja varmasti olisikin yksi seuraavista kehityskohteista.


# Asennusohje

1. Kopioi koodi ja siirry projektikansioon:
  
   git clone https://github.com/vornsami/vuoronhallinta.git
  
   cd vuoronhallinta

3. Asenna riippuvuudet:
   
   npm install
   
5. Kehityspalvelimen suoritus:
  
   npm run dev

8. Tuotantoversion tekeminen:
   
   npm run build

  Tuotantoversion voi suorittaa paikallisesti komennolla:
  
  npm run preview
