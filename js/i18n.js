/* Site language, display currency, and Romanian text translations. */
(function () {
  'use strict';

  const KEY = 'gambit_locale_preferences';
  const EUR_TO_RON = 5.3471; // ECB reference rate, 16 Dec 2026
  const ro = {
    'About': 'Despre', 'About Gambit': 'Despre Gambit', 'About Gambit →': 'Despre Gambit →',
    'Gambit - Home': 'Gambit - Acasă', 'Gambit - About': 'Gambit - Despre', 'Gambit - Brands': 'Gambit - Mărci', 'Gambit - Catalog': 'Gambit - Catalog', 'Gambit - How It Works': 'Gambit - Cum funcționează', 'Gambit - Refurbishing Program': 'Gambit - Programul de recondiționare', 'Gambit - Sending Items': 'Gambit - Trimiterea produselor', 'Gambit': 'Gambit',
    'Learn about Gambit, our collection, and how our inspection process works.': 'Află despre Gambit, colecția noastră și procesul de verificare.',
    'Explore the clothing brands carried at Gambit, available in both new and warehouse-inspected refurbished condition.': 'Descoperă mărcile de haine disponibile la Gambit, în stare nouă sau recondiționată și verificată în depozit.',
    'Browse new and refurbished brand clothing at Gambit. Filter by condition, brand, category, or price.': 'Descoperă haine de marcă noi și recondiționate la Gambit. Filtrează după stare, marcă, categorie sau preț.',
    'Learn how Gambit buys pre-owned clothing, inspects it at our warehouse for authenticity, quality, and wear, and resells it at a lower price.': 'Află cum cumpără Gambit haine second-hand, le verifică autenticitatea, calitatea și uzura în depozit și le revinde la un preț mai mic.',
    'Customize color and size, check warehouse inspection details, and view availability for this item at Gambit.': 'Alege culoarea și mărimea, consultă detaliile verificării în depozit și vezi disponibilitatea produsului la Gambit.',
    'Learn which clothing and accessories Gambit accepts and how to prepare a parcel for the refurbishing program.': 'Află ce haine și accesorii acceptă Gambit și cum să pregătești un colet pentru programul de recondiționare.',
    'Review the steps for preparing clothing and accessories for Gambit’s refurbishing program.': 'Consultă pașii pentru pregătirea hainelor și accesoriilor pentru programul de recondiționare Gambit.',
    'Item': 'Produs', 'one item listed': 'produs listat', 'multiple items listed': 'produse listate',
    'Air Jordan 1 Mid sneaker used as a pricing example': 'Adidaș Air Jordan 1 Mid folosit ca exemplu de preț',
    'A worn pair of Air Jordan 1s': 'O pereche de Air Jordan 1 purtată',
    'Accessories': 'Accesorii', 'Accepted': 'Acceptăm', 'All': 'Toate', 'All available stock': 'Tot stocul disponibil', 'All Brands': 'Toate mărcile',
    'Approved garments are cleaned and offered in Good, Great, or Like New quality. Choose the rating that fits your budget, or select Brand New on the product page.': 'Articolele aprobate sunt curățate și oferite în starea Bună, Foarte bună sau Ca nouă. Alege starea potrivită bugetului tău sau selectează Nou pe pagina produsului.',
    'Authentic clothing from brands featured in the Gambit catalog.': 'Articole vestimentare autentice de la mărcile din catalogul Gambit.',
    'Back to Catalog': 'Înapoi la catalog', 'Beauty products, cosmetics, and opened fragrances.': 'Produse de înfrumusețare, cosmetice și parfumuri desigilate.',
    'Before you send': 'Înainte de expediere', 'Brand': 'Marcă', 'Brand New': 'Nou', 'Brand New & Refurbished': 'Nou și recondiționat',
    'Brand clothing store offering new releases alongside warehouse-inspected refurbished pieces at lower prices.': 'Magazin de articole vestimentare de marcă, cu produse noi și articole recondiționate, verificate în depozit și oferite la prețuri mai mici.',
    'Brand listings can include brand-new and warehouse-checked refurbished products. Each product page shows which conditions, sizes, colors, and quality tiers are currently in stock.': 'Produsele mărcilor pot fi noi sau recondiționate și verificate în depozit. Pagina fiecărui produs arată stările, mărimile, culorile și nivelurile de calitate disponibile.',
    'Brand:': 'Marcă:', 'Brands': 'Mărci', 'Brands we carry at Gambit': 'Mărci disponibile la Gambit', 'Browse Full Catalog': 'Vezi întregul catalog',
    'Browse Refurbished Items': 'Vezi produsele recondiționate', 'Browse with confidence': 'Cumpără cu încredere',
    'Buy new and authenticated refurbished brand clothing in one place.': 'Cumpără într-un singur loc articole de marcă noi și recondiționate, cu autenticitate verificată.',
    'Buying brand clothing does not always have to mean paying full retail price. By purchasing gently worn clothing and accessories directly from people, inspecting every item at our warehouse for authenticity and wear, and cleaning them before resale, Gambit makes the same brands available at lower prices.': 'Articolele vestimentare de marcă nu trebuie să coste întotdeauna prețul integral de retail. Gambit cumpără direct de la oameni haine și accesorii purtate cu grijă, verifică autenticitatea și gradul de uzură în depozit și le curăță înainte de revânzare, oferind aceleași mărci la prețuri mai accesibile.',
    'Catalog': 'Catalog', 'Categories': 'Categorii', 'Category:': 'Categorie:', 'Check accepted items': 'Verifică produsele acceptate', 'Choose condition': 'Alege starea',
    'Clean pieces in good wearable shape. Light signs of use are fine.': 'Articole curate, în stare bună și purtabile. Sunt acceptate urmele ușoare de uzură.',
    'Clear': 'Șterge', 'Clear Saved Items': 'Șterge produsele salvate', 'Clothing and accessories catalog': 'Catalog de haine și accesorii', 'Color:': 'Culoare:',
    'Compare brand-new pieces with refurbished alternatives.': 'Compară produsele noi cu alternativele recondiționate.', 'Condition:': 'Stare:', 'Continue to sending process': 'Continuă către procesul de expediere',
    'Counterfeit or unauthentic items.': 'Produse contrafăcute sau neautentice.', 'Curated Fashion Store': 'Magazin de modă selectată', 'Default': 'Implicit',
    'Estimated Total': 'Total estimat', 'Every item is reviewed for authenticity, condition, and suitability. Sending an item does not guarantee that it will be accepted or listed.': 'Fiecare produs este verificat pentru autenticitate, stare și eligibilitate. Trimiterea unui produs nu garantează acceptarea sau listarea acestuia.',
    'Every pre-owned garment and accessory sold on Gambit goes through an in-person check at our central warehouse before it is listed for sale.': 'Fiecare articol vestimentar și accesoriu second-hand vândut de Gambit este verificat fizic în depozitul nostru înainte de listare.',
    'Every pre-owned piece is checked in person at our warehouse for brand authenticity, material quality, and signs of wear before we list it.': 'Fiecare produs second-hand este verificat fizic în depozitul nostru pentru autenticitate, calitatea materialelor și urme de uzură înainte de listare.',
    'Example Gambit offer after inspection': 'Ofertă exemplificativă Gambit după verificare', 'Explore our brands →': 'Descoperă mărcile →',
    'Explore the collection, compare condition and quality, and save items to revisit.': 'Explorează colecția, compară starea și calitatea produselor și salvează-le pentru mai târziu.',
    'Featured': 'Recomandate', 'Featured items in stock': 'Produse recomandate disponibile', 'Female': 'Femei', 'Male': 'Bărbați', 'Unisex': 'Unisex',
    'Filter by condition to browse Brand New or Refurbished options, then choose the condition and refurbished quality you prefer on each product page.': 'Filtrează după stare pentru a vedea produse noi sau recondiționate, apoi alege starea și nivelul de calitate dorit pe pagina fiecărui produs.',
    'Footwear': 'Încălțăminte', 'GAMBIT': 'GAMBIT', 'Gambit': 'Gambit', 'Gender:': 'Gen:',
    'Give well-loved clothing and accessories another life. Send us authentic, wearable pieces for inspection and possible resale through Gambit.': 'Oferă hainelor și accesoriilor purtate cu grijă o nouă viață. Trimite-ne produse autentice și purtabile pentru verificare și posibilă revânzare prin Gambit.',
    'Here is what to prepare before a parcel can be sent to our refurbishing program.': 'Iată ce trebuie să pregătești înainte de a trimite un colet către programul nostru de recondiționare.',
    'Home': 'Acasă', 'How It Works': 'Cum funcționează', 'How our warehouse inspection works': 'Cum funcționează verificarea în depozit', 'How to prepare a parcel': 'Cum pregătești un colet',
    'Illustrative only, not a guaranteed quote. The actual offer depends on authenticity, condition, size, colourway, completeness, and demand. Marketplace prices are asking prices and may differ from final sale prices.': 'Exemplu orientativ, nu o ofertă garantată. Oferta reală depinde de autenticitate, stare, mărime, culoare, caracterul complet și cerere. Prețurile de pe platformele second-hand sunt prețuri cerute și pot diferi de prețurile finale de vânzare.',
    'Imagine an authentic, complete pair with moderate wear, clean uppers, and soles still firmly attached.': 'Imaginează-ți o pereche autentică și completă, cu uzură moderată, partea superioară curată și tălpile bine fixate.',
    'In Stock': 'În stoc', 'Individual sellers send us brand clothing and accessories they no longer wear. Because we purchase the inventory ourselves, items are shipped straight to our warehouse instead of going directly between buyers and sellers.': 'Vânzătorii individuali ne trimit haine și accesorii de marcă pe care nu le mai poartă. Deoarece cumpărăm noi produsele, acestea ajung direct în depozitul nostru, fără a fi expediate între cumpărător și vânzător.',
    'Items must be authentic, clean, and in wearable condition.': 'Produsele trebuie să fie autentice, curate și purtabile.', 'Items with heavy stains, mold, strong odors, or missing essential parts.': 'Produse cu pete persistente, mucegai, mirosuri puternice sau piese esențiale lipsă.',
    'Items you bookmarked while browsing': 'Produse salvate în timpul navigării', 'Jackets': 'Jachete', 'Keep your items together and review the eligibility rules before packing.': 'Ține produsele împreună și verifică regulile de eligibilitate înainte de ambalare.',
    'Loading item...': 'Se încarcă produsul...', 'Make sure items are clean and fully dry. Fold clothing neatly and pack it securely so it stays protected in transit.': 'Asigură-te că produsele sunt curate și complet uscate. Împăturește hainele ordonat și ambalează-le bine pentru a le proteja în timpul transportului.',
    'Material / Notes:': 'Material / Note:', 'Material:': 'Material:', 'More items in this category': 'Mai multe produse din această categorie', 'New and refurbished options': 'Opțiuni noi și recondiționate',
    'No items match your current filter selection.': 'Niciun produs nu corespunde filtrelor selectate.', 'Original retail price': 'Preț inițial de retail', 'Our online store': 'Magazinul nostru online',
    'Our warehouse staff inspects every piece for brand authenticity, stitching strength, hardware condition, fabric pilling, and any visible wear. Items that fail inspection are never listed in the store.': 'Echipa din depozit verifică autenticitatea, rezistența cusăturilor, starea elementelor metalice, scămoșarea materialului și orice urmă vizibilă de uzură. Produsele care nu trec verificarea nu sunt listate.',
    'Pages': 'Pagini', 'Perfumes': 'Parfumuri', 'Popular Brands': 'Mărci populare', 'Price: High to Low': 'Preț: descrescător', 'Price: Low to High': 'Preț: crescător', 'Product Title': 'Numele produsului',
    'Product pages show a starting price for each item. Choose Brand New or Refurbished, then compare the Good, Great, and Like New prices before saving your selection.': 'Pagina fiecărui produs afișează prețul de pornire. Alege între Nou și Recondiționat, apoi compară prețurile pentru stările Bună, Foarte bună și Ca nouă înainte de a salva selecția.',
    'Product pages show each item\'s available conditions. Where refurbishment is suitable, choose Good, Great, or Like New quality; the selected condition and price are shown before you save it.': 'Paginile produselor afișează stările disponibile. Când recondiționarea este potrivită, poți alege calitatea Bună, Foarte bună sau Ca nouă; starea și prețul selectate sunt afișate înainte de salvare.',
    'Read how inspection works →': 'Află cum funcționează verificarea →', 'Refurbished (Lower Price)': 'Recondiționat (preț mai mic)', 'Refurbished quality': 'Calitate recondiționată',
    'Reset Filters': 'Resetează filtrele', 'Return to Catalog': 'Înapoi la catalog', 'Review accepted items': 'Verifică produsele acceptate',
    'Review the accepted-items list, check each piece for damage, and keep footwear pairs and matching accessories together.': 'Consultă lista produselor acceptate, verifică fiecare articol pentru deteriorări și păstrează împreună perechile de încălțăminte și accesoriile asortate.',
    'Review the sending-process page for the information you would need before shipping. Do not mail a parcel without confirmed delivery instructions.': 'Consultă pagina procesului de expediere pentru informațiile necesare. Nu trimite coletul fără instrucțiuni de livrare confirmate.',
    'Save to List': 'Salvează', 'Saved Items': 'Produse salvate', 'Search': 'Caută', 'Select Size': 'Alege mărimea', 'Sell to Gambit': 'Vinde către Gambit',
    'Send only clean, fully dry items that meet the acceptance guidelines. Pack them securely and keep shoe pairs together.': 'Trimite doar produse curate, complet uscate și conforme cu regulile de acceptare. Ambalează-le bine și păstrează perechile de pantofi împreună.',
    'Sending items to Gambit': 'Trimiterea produselor către Gambit', 'Sending process': 'Procesul de expediere', 'Shirts, tees, trousers, knitwear, dresses, coats, and jackets.': 'Cămăși, tricouri, pantaloni, articole tricotate, rochii, paltoane și jachete.',
    'Shop Refurbished': 'Cumpără produse recondiționate', 'Shop brand-new seasonal clothing at standard retail prices, or pick refurbished pieces from the same brands for less.': 'Alege haine noi de sezon la prețuri standard de retail sau produse recondiționate de la aceleași mărci, la prețuri mai mici.',
    'Size:': 'Mărime:', 'Sort:': 'Sortare:', 'Start the sending process': 'Începe procesul de expediere', 'The Gambit Refurbishing Program': 'Programul de recondiționare Gambit',
    'This page is a guide to the sending steps. It does not submit an intake request, confirm item acceptance, or generate a shipping label. Wait for confirmed delivery instructions before sending anything.': 'Această pagină prezintă pașii de expediere. Nu trimite o cerere de preluare, nu confirmă acceptarea produselor și nu generează o etichetă de transport. Așteaptă instrucțiunile de livrare confirmate înainte de a expedia orice produs.',
    'Torn, ripped, destroyed, or structurally damaged pieces.': 'Articole rupte, sfâșiate, distruse sau deteriorate structural.', 'Typical private-market asking range for a used pair': 'Interval orientativ al prețurilor cerute pe piața second-hand',
    'Underwear, socks, swimwear, or other intimate garments.': 'Lenjerie intimă, șosete, costume de baie sau alte articole intime.',
    'Use the delivery address and carrier instructions confirmed by Gambit before handing over a parcel.': 'Folosește adresa de livrare și instrucțiunile transportatorului confirmate de Gambit înainte de a preda coletul.',
    'Use these steps before sending anything to Gambit.': 'Urmează acești pași înainte de a trimite produse către Gambit.', 'View all 40 brands': 'Vezi toate cele 40 de mărci', 'View all items →': 'Vezi toate produsele →',
    'Warehouse Check:': 'Verificare în depozit:', 'Warehouse authentication': 'Autentificare în depozit', 'We cannot accept': 'Nu putem accepta',
    'We could not find that item in our current inventory.': 'Nu am găsit produsul în stocul disponibil.', 'Wearable shoes, sneakers, bags, belts, scarves, and other durable fashion accessories.': 'Pantofi purtabili, adidași, genți, curele, eșarfe și alte accesorii de modă rezistente.',
    'What we accept': 'Ce produse acceptăm', 'Why we offer both new and refurbished clothing': 'De ce oferim haine noi și recondiționate',
    'Write down each authentic clothing, footwear, or accessory item you plan to send. Note its brand, type, and any visible wear.': 'Notează fiecare articol vestimentar, încălțăminte sau accesoriu autentic pe care vrei să-l trimiți. Menționează marca, tipul și urmele vizibile de uzură.',
    'About Gambit and this school project storefront prototype.': 'Află despre Gambit, colecția noastră și procesul de verificare.',
    'Gambit is a clothing and accessories storefront that offers both brand-new apparel and authenticated refurbished items inspected at our warehouse.': 'Gambit este un magazin de haine și accesorii care oferă produse noi și articole recondiționate, autentificate și verificate în depozitul nostru.',
    'Gambit buys clothing and accessories from people, inspects them at our warehouse for authenticity, quality, and wear, and sells them alongside brand-new clothing.': 'Gambit cumpără haine și accesorii de la oameni, le verifică autenticitatea, calitatea și gradul de uzură în depozit, apoi le oferă alături de produse noi.',
    'Gambit buys clothing and accessories from people, inspects every item at our warehouse for authenticity, quality, and wear, and sells them alongside brand-new pieces. Choose refurbished items when you want the same brands at a lower price.': 'Gambit cumpără haine și accesorii de la oameni, verifică autenticitatea, calitatea și uzura fiecărui produs în depozit, apoi le oferă alături de articole noi. Alege produse recondiționate dacă vrei aceleași mărci la un preț mai mic.',
    'Showing 9 items': 'Se afișează 9 produse', 'Tees & Shirts': 'Tricouri și cămăși',
    'front view': 'vedere din față', 'back view': 'vedere din spate',
    'Gambit brings together curated clothing, footwear, accessories, and fragrances. Product pages show available conditions and prices, and saved items make it easy to return to your favorites.': 'Gambit reunește haine, încălțăminte, accesorii și parfumuri atent selectate. Paginile produselor afișează stările și prețurile disponibile, iar lista de salvate te ajută să revii la preferatele tale.',
    'Gambit - New & Authenticated Refurbished Brand Clothing': 'Gambit - Haine de marcă noi și recondiționate, cu autenticitate verificată',
    'About - Gambit': 'Despre - Gambit', 'Brands - Gambit': 'Mărci - Gambit', 'Catalog - Gambit': 'Catalog - Gambit', 'How It Works - Gambit': 'Cum funcționează - Gambit', 'Refurbishing Program - Gambit': 'Programul de recondiționare - Gambit', 'Sending Items - Gambit': 'Trimiterea produselor - Gambit',
    'Gambit Home': 'Pagina principală Gambit', 'Primary Navigation': 'Navigare principală', 'Mobile Navigation': 'Navigare mobilă', 'Breadcrumb': 'Fir de navigare', 'Saved Items': 'Produse salvate',
    'Toggle product search': 'Deschide căutarea produselor', 'Open saved items': 'Deschide produsele salvate', 'Open menu': 'Deschide meniul', 'Close menu': 'Închide meniul', 'Close product details': 'Închide detaliile produsului', 'Close saved items': 'Închide produsele salvate',
    'Search clothing': 'Caută haine', 'Filter brands': 'Filtrează mărcile', 'Filter by condition': 'Filtrează după stare', 'Filter by gender': 'Filtrează după gen', 'Filter by category': 'Filtrează după categorie',
    'Search clothing, brands, or refurbished items...': 'Caută haine, mărci sau produse recondiționate...', 'Search by item name, brand (Nike, Dior, Gucci...), or condition...': 'Caută după produs, marcă (Nike, Dior, Gucci...) sau stare...', 'Filter brands (e.g. Nike, Dior, Rolex, Zara)...': 'Filtrează mărcile (de ex. Nike, Dior, Rolex, Zara)...',
    'Gambit Logo': 'Sigla Gambit', 'Gambit Logo with Wordmark': 'Sigla Gambit cu numele mărcii', 'Show front image': 'Afișează imaginea din față', 'Show back image': 'Afișează imaginea din spate',
    'Customize & View': 'Detalii produs', 'From': 'De la', 'Sold Out': 'Stoc epuizat', 'Sold out': 'Stoc epuizat', 'Low Stock': 'Stoc limitat', 'Great': 'Foarte bună', 'Good': 'Bună', 'Like New': 'Ca nouă', 'New': 'Nou', 'Refurbished': 'Recondiționat',
    'Unused, with original tags': 'Nepurtat, cu etichetele originale', 'Inspected and cleaned; choose a quality rating': 'Verificat și curățat; alege nivelul de calitate', 'Out of stock': 'Indisponibil',
    'Visible signs of wear; cleaned and fully functional': 'Urme vizibile de uzură; curățat și complet funcțional', 'Light signs of wear': 'Urme ușoare de uzură', 'Minimal signs of wear': 'Urme minime de uzură',
    'Quantity:': 'Cantitate:', 'Variant:': 'Variantă:', 'Currently Sold Out': 'Momentan indisponibil', 'brand new': 'nou', 'in stock': 'în stoc', 'left': 'rămase', 'available': 'disponibile',
    'Authenticated, inspected, and cleaned by our warehouse team.': 'Autentificat, verificat și curățat de echipa noastră din depozit.', 'Unused and unworn, with original tags and packaging where supplied.': 'Nepurtat și nefolosit, cu etichetele și ambalajul original, dacă au fost incluse.',
    'Select color': 'Alege culoarea', 'out of stock': 'indisponibil', 'One Size': 'Mărime universală', 'Size': 'Mărime', 'Remove': 'Elimină', 'Saved': 'Salvat',
    'Good, Great, Like New': 'Bună, Foarte bună, Ca nouă', 'Showing': 'Se afișează', 'product singular': 'produs', 'product plural': 'produse', 'listed': 'listate', 'item': 'produs', 'items': 'produse', 'View in catalog': 'Vezi în catalog',
    'Footwear, Tees, Jackets, Underwear & Accessories': 'Încălțăminte, tricouri, jachete, lenjerie și accesorii', 'Footwear, Tees & Jackets': 'Încălțăminte, tricouri și jachete', 'Tees & Jackets': 'Tricouri și jachete', 'Footwear & Tees': 'Încălțăminte și tricouri',
    'Shirts, Jackets & Perfumes': 'Cămăși, jachete și parfumuri', 'Shirts, Jackets, Accessories & Perfumes': 'Cămăși, jachete, accesorii și parfumuri', 'Accessories & Perfumes': 'Accesorii și parfumuri', 'Shirts, Jackets & Accessories': 'Cămăși, jachete și accesorii',
    'Jackets & Accessories': 'Jachete și accesorii', 'Jackets, Accessories & Perfumes': 'Jachete, accesorii și parfumuri', 'Footwear, Shirts, Jackets & Accessories': 'Încălțăminte, cămăși, jachete și accesorii', 'Footwear, Shirts & Accessories': 'Încălțăminte, cămăși și accesorii',
    'Tees, Shirts & Jackets': 'Tricouri, cămăși și jachete', 'Tees, Jackets & Perfumes': 'Tricouri, jachete și parfumuri', 'Shirts, Accessories & Perfumes': 'Cămăși, accesorii și parfumuri', 'Footwear & Jackets': 'Încălțăminte și jachete',
    'Accessories & Watches': 'Accesorii și ceasuri', 'Footwear, Jackets & Accessories': 'Încălțăminte, jachete și accesorii', 'Tees, Shirts & Perfumes': 'Tricouri, cămăși și parfumuri', 'Watches & Accessories': 'Ceasuri și accesorii',
    'Perfumes (EDT, EDP, Elixir)': 'Parfumuri (EDT, EDP, Elixir)', 'Tees': 'Tricouri', 'Shirts': 'Cămăși', 'Underwear': 'Lenjerie', 'Accessories': 'Accesorii',
    '1. We buy directly from people': '1. Cumpărăm direct de la oameni', '2. Warehouse authenticity and quality check': '2. Verificarea autenticității și calității în depozit', '3. Cleaned, graded, and priced lower': '3. Curățare, evaluare și preț mai mic',
    '1. Check and sort': '1. Verifică și sortează', '1. Make an item list': '1. Fă o listă cu produsele', '2. Clean and pack': '2. Curăță și ambalează', '2. Prepare the parcel': '2. Pregătește coletul', '3. Confirm delivery details': '3. Confirmă detaliile livrării', '3. Follow the sending instructions': '3. Urmează instrucțiunile de expediere'
  };

  const productRo = {
    'nike-af1-07': 'Siluetă clasică inspirată de baschet, disponibilă în variante Low, Mid și High și în mai multe culori oficiale.',
    'nike-aj1': 'Adidași retro Jordan purtați, verificați și curățați în depozitul nostru, oferiți sub prețul de retail.',
    'nike-court-vision': 'Stil retro de baschet din anii ’80, disponibil în variante Low, Mid și High, inclusiv ediții de iarnă.',
    'nike-socks-pack': 'Disponibili în stiluri Ankle, Crew, Calf, Cushioned și Elevated cu tehnologia Dri-FIT.',
    'nike-nsw-tee': 'Tricou din bumbac cu croială lejeră, călcat cu abur și verificat în depozitul nostru.',
    'nike-acg-jacket': 'Jachetă din fleece călduroasă, verificată pentru păstrarea volumului și cusături curate.',
    'nike-pro-underwear': 'Croială sport confortabilă, cu cusături plate și betelie respirabilă.',
    'adidas-samba': 'Siluetă joasă de pantof indoor, cu cele trei dungi zimțate.',
    'fear-of-god-tee': 'Tricou cu umeri căzuți și croială boxy, verificat pentru forma decolteului și integritatea imprimeului.',
    'off-white-tee': 'Tricou lejer cu guler rotund și motivul emblematic cu săgeți pe spate.',
    'balenciaga-hoodie': 'Jachetă cu fermoar și croială amplă, verificată și călcată cu abur în depozit.',
    'yeezy-foam': 'Adidași ușori din material tricotat, curățați și verificați în depozitul nostru.',
    'dg-perfume': 'Parfum proaspăt cu citrice mediteraneene, în variante Eau de Toilette și Intense EDP.',
    'dior-sauvage': 'Disponibil în variante Eau de Toilette, Eau de Parfum și Elixir concentrat.',
    'hermes-belt': 'Curea reversibilă din piele neagră și maro-aurie, verificată în depozitul nostru.',
    'versace-shirt': 'Cămașă cu mânecă lungă din mătase, curățată chimic și verificată pentru agățături.',
    'burberry-shirt': 'Cămașă cu nasturi și mânecă lungă, croită din poplin de bumbac respirabil.',
    'moncler-jacket': 'Jachetă matlasată din puf, cu glugă detașabilă, curățată profesional și autentificată.',
    'chanel-bleu': 'Linie clasică de parfumuri Chanel, în variante Eau de Toilette și Eau de Parfum.',
    'ysl-libre': 'Parfum emblematic Yves Saint Laurent, în variante EDP și Le Parfum.',
    'gucci-bag': 'Geantă autentificată din piele, cu bareta glisantă cu lanț și sac de protecție.',
    'prada-jacket': 'Jachetă minimalistă cu fermoar și emblematicul logo triunghiular metalic emailat.',
    'armani-shirt': 'Cămașă elegantă cu croială slim și broderie discretă cu vulturul brandului.',
    'tommy-tee': 'Tricou clasic cu guler rotund și steagul brodat pe piept.',
    'givenchy-tee': 'Tricou lejer din bumbac, cu inscripția Givenchy pe partea din față.',
    'tom-ford-perfume': 'Parfum Eau de Parfum lemnos și afumat din colecția Private Blend.',
    'rick-owens-boots': 'Siluetă emblematică de adidași înalți, curățați și verificați în depozitul nostru.',
    'cartier-bracelet': 'Brățară ovală autentificată, livrată împreună cu șurubelnița.',
    'louboutin-heels': 'Pantofi autentificați cu vârf ascuțit și talpă roșie emblematică, verificați pentru stabilitatea tocului.',
    'fendi-jacket': 'Jachetă ușoară, reversibilă, verificată în depozitul nostru.',
    'lv-sneakers': 'Adidași joși de oraș, curățați și autentificați.',
    'cdg-tee': 'Tricou clasic cu guler rotund și emblemă inimă brodată.',
    'fossil-watch': 'Ceas cronograf cu ramă texturată industrial, verificat în depozitul nostru.',
    'rolex-datejust': 'Ceas second-hand autentificat, servisat și testat la presiune în atelierul nostru.',
    'jpg-le-male': 'Parfum emblematic Jean Paul Gaultier, în variante EDT, Le Parfum EDP și Elixir.',
    'hugo-boss-shirt': 'Cămașă business cu croială slim, călcată cu abur și gata de purtat.'
  };

  const valueRo = {
    'Full-grain leather upper, Air-Sole cushioning': 'Parte superioară din piele integrală, amortizare Air-Sole', 'Leather upper, encapsulated Air unit': 'Parte superioară din piele, unitate Air încapsulată',
    'Synthetic leather upper, regular and WNTR winterized traction': 'Parte superioară din piele sintetică, talpă obișnuită și aderență de iarnă WNTR', 'Sweat-wicking cotton-poly Dri-FIT blend': 'Amestec de bumbac și poliester Dri-FIT care elimină transpirația',
    '100% Heavyweight Cotton Jersey': 'Jerseu greu, 100% bumbac', 'Polartec thermal fleece': 'Fleece termic Polartec', 'Dri-FIT stretch microfiber': 'Microfibră elastică Dri-FIT', 'Full-grain leather with suede T-toe and gum sole': 'Piele integrală cu vârf în T din piele întoarsă și talpă gumă',
    'Heavyweight 100% Cotton': 'Bumbac greu, 100%', '100% Cotton Jersey': 'Jerseu 100% bumbac', 'Heavyweight loopback cotton': 'Bumbac greu cu interior buclat', 'Primeknit upper with Boost midsole': 'Parte superioară Primeknit cu talpă intermediară Boost',
    'Sicilian lemon, cedarwood, and white rose': 'Lămâie siciliană, lemn de cedru și trandafir alb', 'Calabrian bergamot, lavender, and woods': 'Bergamotă calabreză, lavandă și note lemnoase', 'Box calfskin and Togo leather with palladium H-buckle': 'Piele Box și Togo, cu cataramă H din paladiu',
    '100% Italian Silk Twill': 'Satin de mătase italiană 100%', '100% Stretch Cotton Poplin': 'Poplin elastic din bumbac 100%', 'Nylon laqué shell with goose down fill': 'Exterior din nylon lăcuit, umplutură din puf de gâscă',
    'Citrus, cedar, jasmine, and sandalwood': 'Citrice, cedru, iasomie și lemn de santal', 'Orange blossom, lavender, and warm vanilla': 'Floare de portocal, lavandă și vanilie caldă', 'Matelassé chevron leather with antique gold hardware': 'Piele matlasată cu model chevron și accesorii metalice aurii antichizate',
    '100% Regenerated Nylon': 'Nylon regenerat 100%', '97% Cotton, 3% Elastane': '97% bumbac, 3% elastan', '100% Organic Cotton': 'Bumbac organic 100%', '100% Cotton': 'Bumbac 100%',
    'Oud wood, cardamom, sandalwood, and vetiver': 'Lemn de oud, cardamom, lemn de santal și vetiver', 'Waxed cotton canvas with shark-tooth rubber sole': 'Pânză cerată din bumbac și talpă de cauciuc cu profil dințat',
    '18k Solid Gold with screw mechanism': 'Aur masiv de 18 karate, cu mecanism cu șuruburi', 'Patent calfskin leather with signature red lacquered sole': 'Piele de vițel lăcuită și talpă lăcuită roșie emblematică', 'Technical polyamide shell': 'Exterior din poliamidă tehnică',
    'Grained calfskin leather with gel-injected outsole': 'Piele de vițel granulată, cu talpă injectată cu gel', '100% Japanese Cotton': 'Bumbac japonez 100%', 'Brushed stainless steel and leather strap': 'Oțel inoxidabil periat și curea din piele',
    'Oystersteel case and Jubilee bracelet, sapphire crystal': 'Carcasă din oțel Oystersteel și brățară Jubilee, cristal de safir', 'Lavender, mint, vanilla, and tonka bean': 'Lavandă, mentă, vanilie și boabe de tonka', '100% Easy-Iron Cotton': 'Bumbac 100%, ușor de călcat',
    'Cotton': 'Bumbac', 'Recycled polyester': 'Poliester reciclat', 'Suede upper': 'Parte superioară din piele întoarsă', 'Cotton-blend fleece': 'Fleece din amestec de bumbac', 'Cotton fleece': 'Fleece din bumbac', 'Cotton jacquard': 'Jacquard din bumbac', 'Cotton jersey': 'Jerseu din bumbac',
    'Leather': 'Piele', 'Mesh and leather': 'Plasă și piele', 'Knit upper': 'Parte superioară tricotată', 'EVA foam': 'Spumă EVA', 'Amber and tobacco': 'Ambră și tutun', 'Cotton poplin': 'Poplin de bumbac',
    'Calfskin': 'Piele de vițel', 'Orange and vetiver': 'Portocală și vetiver', 'Silk twill': 'Satin de mătase', 'Mint and tonka bean': 'Mentă și boabe de tonka', 'Cotton gabardine': 'Gabardină de bumbac',
    'Cashmere': 'Cașmir', 'Virgin wool': 'Lână virgină', 'Nylon with down fill': 'Nylon cu umplutură din puf', 'Aldehydes and jasmine': 'Aldehide și iasomie', 'Lambskin': 'Piele de miel', 'Sage and apple': 'Salvie și măr',
    'Wool': 'Lână', 'Leather and mesh': 'Piele și plasă', 'Marine notes and patchouli': 'Note marine și paciuli', 'Iris and patchouli': 'Iris și paciuli', 'Polyamide': 'Poliamidă', 'Acetate': 'Acetat', 'Canvas': 'Pânză',
    'Steel case': 'Carcasă din oțel', 'Metal frame': 'Ramă metalică', 'Patent leather': 'Piele lăcuită', 'FF jacquard': 'Jacquard FF', 'Coated canvas': 'Pânză acoperită', 'Cedar and sandalwood': 'Cedru și lemn de santal',
    'Oystersteel': 'Oțel Oystersteel', 'Pear and vanilla': 'Pară și vanilie', 'Honey and gardenia': 'Miere și gardenie', 'Apple and sandalwood': 'Măr și lemn de santal', 'Cotton blend': 'Amestec de bumbac',
    'Inspected before listing.': 'Verificat înainte de listare.', 'Brand-new box stock directly from supplier with original tags.': 'Produs nou în cutie, direct de la furnizor, cu etichetele originale.', 'Brand-new stock with original woven neck label.': 'Produs nou, cu eticheta originală țesută la guler.',
    'Checked for stitching symmetry, sole tread depth, and box/tag authenticity.': 'Verificate simetria cusăturilor, adâncimea profilului tălpii și autenticitatea cutiei și etichetelor.',
    'Inspected for midsole separation, heel collar wear, and lace condition.': 'Verificate desprinderea tălpii intermediare, uzura gulerului călcâiului și starea șireturilor.', 'Brand-new sealed multi-pack.': 'Pachet multiplu nou, sigilat.',
    'Checked for collar stretch, print cracking, and care label authenticity.': 'Verificate întinderea gulerului, crăparea imprimeului și autenticitatea etichetei de întreținere.', 'Zipper track, elastic cuffs, and ACG embroidery verified.': 'Verificate fermoarul, manșetele elastice și broderia ACG.',
    'Underwear is only sold brand-new in sealed retail packaging.': 'Lenjeria intimă se vinde doar nouă, în ambalajul original sigilat.', 'Brand-new boxed stock with original tags.': 'Produs nou în cutie, cu etichetele originale.',
    'Rubberized back label and wash tag verified.': 'Verificate eticheta cauciucată de pe spate și eticheta de spălare.', 'Neck hangtag, Certilogo, and back print crack-check completed.': 'Verificate eticheta de la gât, Certilogo și eventualele fisuri ale imprimeului.',
    'Care label typography, zipper engraving, and fabric weight verified.': 'Verificate fontul etichetei de întreținere, gravura fermoarului și greutatea materialului.', 'Boost pellet texture, box label, and insole print authenticated.': 'Autentificate textura granulelor Boost, eticheta cutiei și imprimeul branțului.',
    'Sealed retail bottle with verified batch code.': 'Flacon nou sigilat, cu codul lotului verificat.', 'Sealed box batch code verified for authenticity.': 'Codul de lot al cutiei sigilate verificat pentru autenticitate.',
    'Blind stamp year mark, edge glazing, and buckle engraving verified.': 'Verificate marcajul anului, finisajul marginilor și gravura cataramei.', 'CLG authenticity tag and mother-of-pearl buttons verified.': 'Verificate eticheta de autenticitate CLG și nasturii din sidef.',
    'Brand-new stock with original Burberry hangtags.': 'Produs nou, cu etichetele originale Burberry.', 'Certilogo QR code, comic strip interior label, and sleeve pocket checked.': 'Verificate codul QR Certilogo, eticheta interioară cu benzi desenate și buzunarul de pe mânecă.',
    'Sealed retail bottle with verified batch code.': 'Flacon nou sigilat, cu codul lotului verificat.', 'Sealed box batch code verified.': 'Codul de lot al cutiei sigilate a fost verificat.',
    'Serial number stamp, microfiber lining, and chain clasp verified.': 'Verificate ștanța cu numărul de serie, căptușeala din microfibră și închizătoarea lanțului.',
    'Currently sold out - new warehouse arrivals restock weekly.': 'Momentan indisponibil - stocul din depozit se reînnoiește săptămânal.', 'Certilogo tag and cuff stitching verified.': 'Verificate eticheta Certilogo și cusăturile manșetelor.',
    'Brand-new stock with original tags.': 'Produs nou, cu etichetele originale.', 'Collar label stitching and print density verified.': 'Verificate cusăturile etichetei gulerului și densitatea imprimeului.',
    'Sealed bottle batch code and atomizer verified.': 'Verificate codul lotului de pe flaconul sigilat și pulverizatorul.', 'Side zipper, toe cap, and sole wear inspected.': 'Verificate fermoarul lateral, întăritura vârfului și uzura tălpii.',
    'Hallmark stamps, serial number, and gold purity verified.': 'Verificate marcajele, numărul de serie și puritatea aurului.', 'Insole stamp, heel tip condition, and red sole lacquer verified.': 'Verificate ștanța branțului, starea flecului și lacul tălpii roșii.',
    'RFID tag, zipper pullers, and FF jacquard lining verified.': 'Verificate eticheta RFID, cursoarele fermoarului și căptușeala jacquard FF.', 'Date code, monogram embossing, and outsole wear verified.': 'Verificate codul datei, monograma embosată și uzura tălpii.',
    'New battery installed and quartz movement accuracy tested.': 'Baterie nouă instalată și precizia mecanismului cu cuarț testată.', 'Movement amplitude, serial engraving, and bracelet clasp inspected by watchmaker.': 'Amplitudinea mecanismului, gravura seriei și închizătoarea brățării verificate de ceasornicar.',
    'Sealed retail tin with verified batch code.': 'Cutie metalică sigilată, cu codul lotului verificat.', 'Collar stiffness, cuff buttons, and hem stitching inspected.': 'Verificate rigiditatea gulerului, nasturii manșetelor și cusătura tivului.'
  };

  const brandFocus = {
    'Footwear, Tees, Jackets, Underwear & Accessories': 'Încălțăminte, tricouri, jachete, lenjerie și accesorii', 'Footwear, Tees & Jackets': 'Încălțăminte, tricouri și jachete', 'Tees & Jackets': 'Tricouri și jachete', 'Footwear & Tees': 'Încălțăminte și tricouri',
    'Shirts, Jackets & Perfumes': 'Cămăși, jachete și parfumuri', 'Shirts, Jackets, Accessories & Perfumes': 'Cămăși, jachete, accesorii și parfumuri', 'Accessories & Perfumes': 'Accesorii și parfumuri', 'Shirts, Jackets & Accessories': 'Cămăși, jachete și accesorii',
    'Jackets & Accessories': 'Jachete și accesorii', 'Jackets, Accessories & Perfumes': 'Jachete, accesorii și parfumuri', 'Footwear, Shirts, Jackets & Accessories': 'Încălțăminte, cămăși, jachete și accesorii', 'Footwear, Shirts & Accessories': 'Încălțăminte, cămăși și accesorii',
    'Tees, Shirts & Jackets': 'Tricouri, cămăși și jachete', 'Tees, Jackets & Perfumes': 'Tricouri, jachete și parfumuri', 'Shirts, Accessories & Perfumes': 'Cămăși, accesorii și parfumuri', 'Footwear & Jackets': 'Încălțăminte și jachete',
    'Accessories & Watches': 'Accesorii și ceasuri', 'Footwear, Jackets & Accessories': 'Încălțăminte, jachete și accesorii', 'Tees, Shirts & Perfumes': 'Tricouri, cămăși și parfumuri', 'Watches & Accessories': 'Ceasuri și accesorii'
  };

  let prefs;
  try { prefs = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch { prefs = null; }
  const firstVisit = !prefs;
  prefs = prefs || { language: 'ro', currency: 'RON' };
  if (!['ro', 'en'].includes(prefs.language)) prefs.language = 'ro';
  if (!['EUR', 'RON'].includes(prefs.currency)) prefs.currency = 'RON';

  function t(value) {
    if (prefs.language !== 'ro') return value;
    return ro[value] || brandFocus[value] || value;
  }
  function formatPrice(amount, decimals = 0) {
    const value = (Number(amount) || 0) * (prefs.currency === 'RON' ? EUR_TO_RON : 1);
    return new Intl.NumberFormat(prefs.language === 'ro' ? 'ro-RO' : 'en-IE', {
      style: 'currency', currency: prefs.currency, minimumFractionDigits: decimals, maximumFractionDigits: Math.max(decimals, 2)
    }).format(value);
  }
  function localizeProduct(item, field) {
    if (prefs.language !== 'ro') return item[field] || '';
    if (field === 'description') {
      if (productRo[item.id]) return productRo[item.id];
      const marker = ` by ${item.brand}.`;
      if ((item.description || '').endsWith(marker)) return `Produsul ${item.title}, de la ${item.brand}.`;
    }
    return valueRo[item[field]] || t(item[field] || '');
  }
  function localizeTree(root) {
    if (!root || prefs.language !== 'ro') return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const raw = node.nodeValue;
      const normalized = raw.replace(/\s+/g, ' ').trim();
      const translated = t(normalized);
      if (translated !== normalized) node.nodeValue = `${raw.match(/^\s*/)?.[0] || ''}${translated}${raw.match(/\s*$/)?.[0] || ''}`;
    }
    const elements = root.nodeType === Node.ELEMENT_NODE ? [root, ...root.querySelectorAll('*')] : [];
    for (const element of elements) for (const attribute of ['placeholder', 'aria-label', 'title', 'alt']) {
      if (element.hasAttribute(attribute)) element.setAttribute(attribute, t(element.getAttribute(attribute)));
    }
  }
  function formatStaticPrices() {
    document.querySelectorAll('[data-price-eur]').forEach((el) => {
      const formatted = formatPrice(el.dataset.priceEur, Number(el.dataset.decimals || 0));
      if (el.textContent !== formatted) el.textContent = formatted;
    });
    document.querySelectorAll('[data-price-range-eur]').forEach((el) => {
      const [min, max] = el.dataset.priceRangeEur.split(',').map(Number);
      const formatted = `${formatPrice(min)}–${formatPrice(max)}`;
      if (el.textContent !== formatted) el.textContent = formatted;
    });
  }

  document.documentElement.lang = prefs.language;
  if (prefs.language === 'ro') {
    localizeTree(document.body);
    document.title = t(document.title);
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.content = t(meta.content);
  }
  formatStaticPrices();
  const observer = new MutationObserver((records) => {
    if (prefs.language !== 'ro') return;
    for (const record of records) {
      if (record.type === 'characterData') localizeTree(record.target.parentElement);
      for (const node of record.addedNodes) if (node.nodeType === Node.ELEMENT_NODE) localizeTree(node); else if (node.nodeType === Node.TEXT_NODE) localizeTree(node.parentElement);
    }
    formatStaticPrices();
  });
  observer.observe(document.body, { childList: true, subtree: true, characterData: true });

  function installSettings() {
    const search = document.getElementById('search-toggle-btn');
    if (!search) return;
    const actions = search.parentElement;
    const button = document.createElement('button');
    button.type = 'button'; button.id = 'settings-toggle-btn'; button.className = 'icon-btn settings-toggle-btn';
    button.innerHTML = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19 13a7 7 0 0 0-8-8M5 11a7 7 0 0 0 8 8m5-2 2 2m-13-1-2 2"></path></svg><span class="settings-toggle-label"></span>';
    actions.insertBefore(button, document.getElementById('saved-open-btn') || null);
    const overlay = document.createElement('div');
    overlay.className = 'settings-backdrop'; overlay.id = 'settings-backdrop'; overlay.hidden = true;
    overlay.innerHTML = `<section class="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title"><button type="button" class="settings-close" id="settings-close-btn">×</button><h2 id="settings-title"></h2><label class="settings-field"><span id="settings-language-label"></span><select id="settings-language"><option value="ro">Română</option><option value="en">English</option></select></label><label class="settings-field"><span id="settings-currency-label"></span><select id="settings-currency"><option value="EUR">EUR (€)</option><option value="RON">RON (lei)</option></select></label><p class="settings-rate" id="settings-rate"></p><div class="settings-actions"><button type="button" class="btn btn-outline" id="settings-cancel-btn"></button><button type="button" class="btn btn-primary" id="settings-save-btn"></button></div></section>`;
    document.body.appendChild(overlay);
    const language = overlay.querySelector('#settings-language');
    const currency = overlay.querySelector('#settings-currency');
    const buttonText = button.querySelector('.settings-toggle-label');
    function copy() {
      const roMode = language.value === 'ro';
      overlay.querySelector('#settings-title').textContent = roMode ? 'Alege limba și moneda' : 'Choose your language and currency';
      overlay.querySelector('#settings-language-label').textContent = roMode ? 'Limbă' : 'Language';
      overlay.querySelector('#settings-currency-label').textContent = roMode ? 'Monedă' : 'Currency';
      overlay.querySelector('#settings-rate').textContent = roMode ? 'Conversie orientativă: 1 EUR = 5,3471 RON (curs de referință BCE, 16 decembrie 2026).' : 'Indicative conversion: 1 EUR = 5.3471 RON (ECB reference rate, 16 December 2026).';
      overlay.querySelector('#settings-save-btn').textContent = roMode ? 'Salvează setările' : 'Save settings';
      overlay.querySelector('#settings-cancel-btn').textContent = roMode ? 'Anulează' : 'Cancel';
      overlay.querySelector('#settings-close-btn').setAttribute('aria-label', roMode ? 'Închide setările' : 'Close settings');
      buttonText.textContent = `${prefs.language.toUpperCase()} · ${prefs.currency}`;
      button.setAttribute('aria-label', roMode ? 'Schimbă limba și moneda' : 'Change language and currency');
    }
    function close() { overlay.hidden = true; document.body.style.overflow = ''; }
    function open() { language.value = prefs.language; currency.value = prefs.currency; copy(); overlay.hidden = false; document.body.style.overflow = 'hidden'; language.focus(); }
    button.addEventListener('click', open);
    language.addEventListener('change', copy);
    overlay.querySelector('#settings-close-btn').addEventListener('click', () => { if (!firstVisit) close(); });
    overlay.querySelector('#settings-cancel-btn').addEventListener('click', () => { if (!firstVisit) close(); });
    overlay.addEventListener('click', (event) => { if (event.target === overlay && !firstVisit) close(); });
    overlay.querySelector('#settings-save-btn').addEventListener('click', () => {
      prefs = { language: language.value, currency: currency.value };
      try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch {}
      window.location.reload();
    });
    copy();
    if (firstVisit) open();
  }
  installSettings();
  window.GAMBIT_I18N = { t, formatPrice, localizeProduct, get language() { return prefs.language; }, get currency() { return prefs.currency; }, get eurToRon() { return EUR_TO_RON; } };
})();
