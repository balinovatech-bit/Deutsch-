// Each scene has a goal, two exchanges, a short text and a writing task.
// Exchanges contain the speaker, translation, intended reply, translation,
// alternative reply and a language cue. Keep IDs stable for saved progress.
export const modules = [
 'Sounds and spelling','Introductions','Dates and time','Family and friends','Eating out',
 'Daily routines','Shopping','Getting around','At home','Study and work',
 'Appointments','Invitations','Weather and hobbies','Everyday problems','A day in Germany'
]
export const scenes = `
At reception|Spell your surname and correct a letter.
Wie heißen Sie?|What is your name?|Ich heiße Klein.|My name is Klein.|Ich wohne in Köln.|Wie heißen Sie asks for your name. Wohnen is about where you live.
Mit einem G?|With a G?|Nein, mit K. K-L-E-I-N.|No, with K. K-L-E-I-N.|Ja, mit G.|Listen for the initial K. German ei sounds like the vowel in English “my”.
Gästeliste · Anna Klein · Zimmer 14|Which room is Anna in?|14|41|Zimmer means room.
Complete your introduction|Ich ___ Klein.|heiße|heißen
On the phone|Ask someone to repeat an email address slowly.
Meine Adresse ist leo@post.de. Alles klar?|My address is leo@post.de. Got it?|Noch einmal, bitte.|One more time, please.|Ja, alles klar.|Noch einmal asks for a repeat. Bitte makes the request polite.
Soll ich langsamer sprechen?|Should I speak more slowly?|Ja, bitte ganz langsam.|Yes, very slowly, please.|Nein, schneller bitte.|Langsam means slow. Schneller means faster.
E-Mail an Leo · Bitte keine Fotos schicken.|What should you leave out?|Photos|Your name|Keine Fotos means no photos.
Ask for a repeat|Noch ___, bitte.|einmal|schneller
First day in class|Greet a classmate and say you are from India.
Hallo! Ich bin Lea. Und du?|Hi! I’m Lea. And you?|Hallo, ich bin Sam.|Hi, I’m Sam.|Bis morgen, Lea!|Ich bin introduces you. Bis morgen is a goodbye.
Woher kommst du?|Where are you from?|Ich komme aus Indien.|I’m from India.|Ich fahre nach Indien.|Aus gives your origin. Nach gives a destination.
Sam aus Indien · Deutschkurs A1 · Raum 3|Where is the class?|Room 3|Room 1|Raum is the room. A1 is the course level.
State your origin|Ich komme ___ Indien.|aus|nach
A new neighbour|Introduce yourself formally and say where you live.
Guten Tag. Wie heißen Sie?|Hello. What is your name?|Mein Name ist Ali Khan.|My name is Ali Khan.|Das ist mein Bruder.|Mein Name ist introduces your own name.
Wo wohnen Sie jetzt?|Where do you live now?|Ich wohne jetzt in Bonn.|I live in Bonn now.|Ich komme aus Rom.|Wo asks where. Woher asks where from.
Ali Khan · Marktstraße 6 · 53111 Bonn|What is the house number?|6|53111|The number after the street is the house number.
Say where you live|Ich ___ in Bonn.|wohne|wohnst
Meeting at the clock|Arrange to meet on Friday at half past seven.
Wann treffen wir uns?|When shall we meet?|Am Freitag.|On Friday.|Am Dienstag.|Use am before a day of the week.
Um sieben oder um halb acht?|At seven or half past seven?|Um halb acht, bitte.|At half past seven, please.|Um sieben Uhr.|Halb acht is halfway to eight, so 7.30.
Freitag · Treffen 19.30 Uhr · Film 20 Uhr|When does the film start?|20.00|19.30|Treffen marks the meeting time. Film marks the start.
Give the time|___ halb acht.|Um|Am
A birthday|Give your birthday and the start time.
Wann hast du Geburtstag?|When is your birthday?|Am dritten Mai.|On the third of May.|Im März.|Dates after am take an ordinal ending in -en.
Wann beginnt die Party?|When does the party begin?|Um sechs Uhr.|At six o’clock.|Zwei Stunden.|Um introduces a time. Zwei Stunden is a duration.
Party am 3. Mai · 18 bis 21 Uhr|How long is the party?|Three hours|Six hours|Bis marks the end at 21.00.
Give the month only|___ Mai.|Im|Am
A family photo|Identify your sister and give her age.
Wer ist das?|Who is that?|Das ist meine Schwester.|That’s my sister.|Das ist mein Bruder.|Schwester is feminine, so use meine.
Wie alt ist sie?|How old is she?|Sie ist zwanzig Jahre alt.|She is twenty.|Sie wohnt in Paris.|Use sein with an age in German.
Mia, 20 · Ben, 12 · Geschwister|Who is younger?|Ben|Mia|Zwölf is twelve. Zwanzig is twenty.
Introduce your sister|Das ist ___ Schwester.|meine|mein
Visiting family|Say that your parents live nearby and you visit on Sundays.
Wohnen deine Eltern weit weg?|Do your parents live far away?|Nein, ganz in der Nähe.|No, very close by.|Ja, sehr weit weg.|In der Nähe means nearby.
Wann besuchst du sie?|When do you visit them?|Immer sonntags.|Every Sunday.|Nur montags.|Sonntags means on Sundays. Sonntag is a single Sunday.
Sonntag · Mittagessen bei Mama und Papa · 13 Uhr|Where is lunch?|At your parents’ home|At a restaurant|Bei plus a person can mean at their place.
Say who lives here|Meine Eltern ___ hier.|wohnen|wohnt
At the bakery|Buy two rolls to take away.
Was möchten Sie?|What would you like?|Zwei Brötchen, bitte.|Two rolls, please.|Ein Brot, bitte.|Brötchen stays the same in the plural. Brot means bread.
Hier essen oder mitnehmen?|Eat here or take away?|Zum Mitnehmen, bitte.|To take away, please.|Hier, bitte.|Zum Mitnehmen is the usual takeaway phrase.
Brötchen 0,60 € · Brot 3,20 €|What do two rolls cost?|1,20 €|3,20 €|Two times sixty cents is one euro twenty.
Order two rolls|Zwei ___, bitte.|Brötchen|Brot
Lunch at a café|Order a coffee without milk and pay by card.
Was möchten Sie trinken?|What would you like to drink?|Einen Kaffee ohne Milch, bitte.|A coffee without milk, please.|Einen Kaffee mit Milch, bitte.|Ohne means without. Mit means with.
Zahlen Sie bar oder mit Karte?|Will you pay cash or by card?|Mit Karte, bitte.|By card, please.|Bar, bitte.|Bar is cash. Mit Karte is by card.
Kaffee 3 € · Tee 2 € · Kartenzahlung ab 3 €|Can you pay for just a coffee by card?|Yes|No|Ab 3 € includes exactly three euros.
Leave out the milk|Einen Kaffee ___ Milch, bitte.|ohne|mit
Before work|Say when you get up and what you eat.
Wann stehst du auf?|When do you get up?|Ich stehe um sechs auf.|I get up at six.|Ich gehe um sechs ins Bett.|Aufstehen splits. The prefix auf moves to the end.
Was isst du morgens?|What do you eat in the morning?|Ich esse Brot.|I eat bread.|Ich trinke Tee.|Essen is eating. Trinken is drinking.
6.00 aufstehen · 6.30 frühstücken · 7.10 Bus|What happens at 6.30?|Breakfast|Catch the bus|Frühstücken means to have breakfast.
Complete the separable verb|Ich stehe um sechs ___.|auf|an
After dinner|Say you wash the dishes first and then read.
Was machst du nach dem Essen?|What do you do after eating?|Zuerst spüle ich das Geschirr.|First I wash the dishes.|Zuerst koche ich.|Zuerst means first. The verb still takes second position.
Und dann?|And then?|Dann lese ich ein Buch.|Then I read a book.|Dann sehe ich fern.|Lesen means to read. Fernsehen means to watch TV.
Heute · Geschirr spülen, lesen, um 22 Uhr schlafen|What comes directly before sleep?|Reading|Washing dishes|Lesen comes immediately before schlafen.
Complete the sentence|Dann ___ ich ein Buch.|lese|liest
At the market|Ask for half a kilo of apples and decline anything else.
Wie viele Äpfel möchten Sie?|How many apples would you like?|Ein halbes Kilo, bitte.|Half a kilo, please.|Zwei Kilo, bitte.|Ein halbes Kilo is 500 grams.
Sonst noch etwas?|Anything else?|Nein, danke. Das ist alles.|No thanks. That’s all.|Ja, noch zwei Birnen.|Das ist alles closes an order.
Äpfel 4 € pro Kilo · Birnen 3 € pro Kilo|What is half a kilo of apples?|2 €|4 €|Pro Kilo gives the price for one kilogram.
Request 500 grams|Ein ___ Kilo, bitte.|halbes|ganzes
Trying on a jacket|Ask for a larger size in blue.
Passt die Jacke?|Does the jacket fit?|Nein, sie ist zu klein.|No, it’s too small.|Ja, sie passt gut.|Zu before an adjective means too. Die Jacke becomes sie.
Eine Nummer größer in Blau oder Rot?|One size bigger in blue or red?|In Blau, bitte.|In blue, please.|In Rot, bitte.|Eine Nummer größer means one size larger.
Jacke · Blau nur in Größe 40 · Rot in 38 und 40|Which size is available in blue?|40|38|Nur means only.
Ask for a larger size|Eine Nummer ___, bitte.|größer|kleiner
At the station|Buy a one-way ticket to Hamburg for today.
Wohin möchten Sie fahren?|Where would you like to go?|Heute nach Hamburg, bitte.|To Hamburg today, please.|Morgen nach Bremen, bitte.|Use nach with most city names for a destination.
Einfach oder hin und zurück?|One way or return?|Nur hin, bitte.|One way only, please.|Hin und zurück, bitte.|Nur hin and einfach both mean one way here.
Hamburg · Abfahrt 10.12 Uhr · Gleis 5|Which platform do you need?|5|12|Gleis gives the platform number. Abfahrt is departure.
Give your destination|Ich fahre ___ Hamburg.|nach|aus
Finding the museum|Ask for the museum and confirm a left turn.
Kann ich Ihnen helfen?|Can I help you?|Ja, wo ist das Museum?|Yes, where is the museum?|Wo ist der Bahnhof?|Wo ist asks for a location. Bahnhof is the station.
Geradeaus und dann links. Alles klar?|Straight ahead and then left. Got it?|Ja, dann links. Danke!|Yes, then left. Thanks!|Ja, dann rechts.|Links is left. Rechts is right.
Museum · Eingang links neben der Bank|What is next to the entrance?|A bank|A station|Neben means next to.
Confirm the left turn|Dann ___, danke.|links|rechts
Room hunting|Ask about rent and arrange a viewing tomorrow.
Was möchten Sie wissen?|What would you like to know?|Wie hoch ist die Miete?|How much is the rent?|Wie groß ist die Küche?|Wie hoch asks about the amount of rent. Wie groß asks about size.
Das Zimmer kostet 450 Euro. Wann können Sie kommen?|The room costs 450 euros. When can you come?|Morgen um zehn.|Tomorrow at ten.|Heute um zehn.|Morgen means tomorrow here. Heute is today.
Zimmer frei · 450 € im Monat · ab Juni|When is the room available?|June|July|Ab Juni means starting in June.
Ask about rent|Wie hoch ist die ___?|Miete|Küche
A missing key|Look for your key and confirm where you found it.
Was suchst du?|What are you looking for?|Ich suche meinen Schlüssel.|I’m looking for my key.|Ich suche mein Handy.|Der Schlüssel becomes meinen Schlüssel as a direct object.
Schau mal auf dem Tisch.|Look on the table.|Da ist er. Danke!|There it is. Thanks!|Er ist nicht da.|Er refers back to the masculine noun Schlüssel.
Bitte den Schlüssel unter die Lampe legen.|Where should you put the key?|Under the lamp|On the chair|Unter means under. Legen means to put down.
Name the object|Ich suche ___ Schlüssel.|meinen|mein
At language school|Sign up for a morning German class.
Welchen Kurs möchten Sie machen?|Which course would you like to take?|Einen Deutschkurs, bitte.|A German course, please.|Einen Englischkurs, bitte.|Deutschkurs combines the language and the course.
Morgens oder abends?|Mornings or evenings?|Morgens, bitte.|Mornings, please.|Abends, bitte.|Morgens means in the mornings. Morgen means tomorrow.
Deutschkurs · Mo und Mi · 9 bis 11 Uhr|Which days are classes?|Monday and Wednesday|Monday and Thursday|Mi abbreviates Mittwoch. Do stands for Donnerstag.
Choose mornings|Ich lerne ___.|morgens|abends
A shift change|Explain you cannot work today and offer tomorrow.
Kannst du heute arbeiten?|Can you work today?|Nein, heute kann ich nicht.|No, I can’t today.|Ja, heute geht es.|Nicht negates the offer. Kann comes before ich after heute.
Und morgen?|What about tomorrow?|Morgen kann ich kommen.|I can come tomorrow.|Morgen auch nicht.|With kann, put the infinitive kommen at the end.
Dienstplan · Dienstag 8 bis 12 Uhr · Pause um 10|When is the break?|10.00|12.00|Pause means break. Bis marks the end of the shift.
Say you can come|Ich ___ morgen kommen.|kann|kannst
Booking an appointment|Request an appointment and accept Thursday.
Praxis Sommer, guten Tag.|Sommer’s office, hello.|Guten Tag. Ich brauche einen Termin.|Hello. I need an appointment.|Ich möchte meinen Termin absagen.|Brauchen means to need. Absagen means to cancel.
Geht es am Donnerstag um neun?|Does Thursday at nine work?|Ja, das passt gut.|Yes, that works well.|Leider nicht.|Das passt is a natural way to accept a proposed time.
Termin am Donnerstag · Bitte zehn Minuten früher kommen.|For a 9.00 appointment, when should you arrive?|8.50|9.10|Früher means earlier.
Request an appointment|Ich brauche einen ___.|Termin|Zug
Moving an appointment|Change your appointment to next week.
Möchten Sie den Termin absagen?|Do you want to cancel the appointment?|Nein, nur verschieben.|No, just reschedule.|Ja, bitte absagen.|Verschieben changes the time without cancelling completely.
Passt es nächste Woche?|Does next week work?|Ja, nächste Woche geht es.|Yes, next week works.|Nein, nur heute.|Nächste Woche means next week.
Neuer Termin · Dienstag statt Montag · 15 Uhr|What is the new day?|Tuesday|Monday|Statt means instead of.
Ask to reschedule|Ich möchte den Termin ___.|verschieben|absagen
Dinner with friends|Accept dinner and offer to bring a salad.
Kommst du am Samstag zum Essen?|Are you coming to dinner on Saturday?|Ja, sehr gern!|Yes, I’d love to!|Nein, leider nicht.|Sehr gern is a warm way to accept.
Was bringst du mit?|What are you bringing?|Ich bringe einen Salat mit.|I’m bringing a salad.|Ich bringe Kuchen mit.|Mitbringen splits into bringe and mit.
Samstag um 19 Uhr bei Liv · Bitte keine Getränke mitbringen.|What can you leave at home?|Drinks|Salad|Keine Getränke means no drinks.
Complete mitbringen|Ich bringe Salat ___.|mit|auf
A different day|Decline a movie tonight and suggest Sunday.
Hast du heute Abend Zeit fürs Kino?|Are you free for a movie tonight?|Heute leider nicht.|Unfortunately not today.|Ja, ich habe Zeit.|Leider softens a refusal.
Wann hast du Zeit?|When are you free?|Wie wäre es am Sonntag?|How about Sunday?|Am Freitag.|Wie wäre es is a useful phrase for suggesting an alternative.
Kino am Sonntag · Wir treffen uns vor dem Eingang.|Where will you meet?|In front of the entrance|Inside the cinema|Vor dem Eingang means in front of the entrance.
Decline politely|Heute ___ nicht.|leider|gern
A rainy afternoon|Describe the rain and suggest staying home.
Wie ist das Wetter bei dir?|What’s the weather like where you are?|Es regnet.|It’s raining.|Die Sonne scheint.|Use es for weather expressions such as es regnet.
Gehen wir trotzdem spazieren?|Shall we go for a walk anyway?|Ich bleibe lieber zu Hause.|I’d rather stay home.|Ja, gehen wir!|Lieber expresses a preference.
Wetter heute · Vormittag Sonne · Nachmittag Regen|When will it rain?|Afternoon|Morning|Nachmittag is afternoon. Regen means rain.
Describe rain|Es ___.|regnet|schneit
Weekend hobbies|Say you like swimming and go twice a week.
Was machst du gern?|What do you like doing?|Ich schwimme gern.|I like swimming.|Ich tanze gern.|Put gern with a verb to say you enjoy doing it.
Wie oft gehst du schwimmen?|How often do you go swimming?|Zweimal pro Woche.|Twice a week.|Einmal im Monat.|Wie oft asks about frequency. Zweimal means twice.
Hallenbad · Montag geschlossen · Dienstag ab 7 Uhr geöffnet|Which day is the pool closed?|Monday|Tuesday|Geschlossen means closed.
Say you enjoy swimming|Ich schwimme ___.|gern|nie
Lost property|Report a lost black bag on the bus.
Was haben Sie verloren?|What did you lose?|Eine schwarze Tasche.|A black bag.|Eine rote Tasche.|Schwarz means black. Rot means red.
Wo war die Tasche zuletzt?|Where was the bag last?|Im Bus.|On the bus.|Im Zug.|Im is short for in dem. Zug means train.
Fundbüro · Abholung mit Ausweis · bis 16 Uhr|What must you bring?|ID|A ticket|Ausweis means identification.
Name the place|Die Tasche war im ___.|Bus|Zug
A broken light|Explain the light is broken and ask for help.
Was funktioniert nicht?|What isn’t working?|Das Licht im Bad geht nicht.|The bathroom light isn’t working.|Das WLAN geht nicht.|Geht nicht can mean something does not work.
Soll ich jemanden schicken?|Shall I send someone?|Ja, bitte. Vielen Dank!|Yes, please. Thank you!|Nein, danke.|Ja, bitte accepts an offer of help.
Hausmeister kommt zwischen 14 und 16 Uhr. Bitte zu Hause bleiben.|What should you do?|Stay home|Wait outside|Zwischen gives a time window. Bleiben means stay.
Explain the fault|Das Licht geht ___.|nicht|gut
Checking in|Confirm a booking for two nights and ask about breakfast.
Haben Sie reserviert?|Have you booked?|Ja, für zwei Nächte.|Yes, for two nights.|Nein, noch nicht.|Für introduces the duration. Nächte is the plural of Nacht.
Haben Sie noch eine Frage?|Do you have another question?|Wann gibt es Frühstück?|When is breakfast served?|Wo ist der Aufzug?|Wann asks about time. Wo asks about place.
Frühstück 7 bis 10 Uhr · Abreise bis 11 Uhr|When must you check out at the latest?|11.00|10.00|Abreise means departure.
Confirm two nights|Für zwei ___, bitte.|Nächte|Nacht
A delayed train|Explain you’ll be late and agree on a meeting point.
Bist du schon da?|Are you here yet?|Nein, mein Zug hat Verspätung.|No, my train is delayed.|Ja, ich bin schon da.|Verspätung haben means to be delayed.
Treffen wir uns am Ausgang?|Shall we meet at the exit?|Ja, ich warte dort.|Yes, I’ll wait there.|Nein, am Eingang.|Ausgang is exit. Eingang is entrance. Dort means there.
Ankunft geplant 17 Uhr · Heute 20 Minuten später|When will the train arrive?|17.20|16.40|Später means later, so add twenty minutes.
Write that the train is delayed|Mein Zug hat ___.|Verspätung|Zeit
`.trim().split('\n').reduce((all,line,i)=>{
 const fields=line.split('|')
 if(i%5===0)all.push([fields])
 else all.at(-1).push(fields)
 return all
},[])

// One worked example and an independent speaking task per module.
export const focus=[
 ['Hear the vowel','Listen for ei in mein and ie in wie. Ei sounds like the vowel in English “my”, while ie is a long “ee”. For spelling, say each letter separately.','Wie ist mein Name?','What is my name?','Spell your first name, then ask a partner to spell theirs.'],
 ['Du or Sie?','Use du with a classmate and Sie in a formal introduction. The verb changes from heißt to heißen.','Wie heißt du? Wie heißen Sie?','What is your name? (informal, then formal)','Greet a classmate. Give your name, your city and where you come from.'],
 ['Am or um?','Use am with a day or date and um with a clock time. Halb neun is thirty minutes before nine.','Am Montag um halb neun.','On Monday at 8.30.','Invite someone to meet on a different day at half past four.'],
 ['Mein or meine?','For the subject of a sentence, use mein with der or das nouns and meine with die nouns and plurals.','Mein Bruder und meine Schwester sind hier.','My brother and my sister are here.','Describe two people in a family photo. Give their names and ages.'],
 ['Order politely','Ich hätte gern is a useful polite request. A masculine object takes einen. Feminine and neuter objects keep eine and ein.','Ich hätte gern einen Tee und ein Wasser.','I’d like a tea and a water.','Order a drink and something to eat. Say how you want to pay.'],
 ['Verbs with two parts','When the prefix separates, put it at the end of the statement. Anrufen becomes rufe … an.','Ich rufe heute meine Mutter an.','I’m calling my mother today.','Describe your morning. Include a time and a verb with a separate prefix.'],
 ['Ask for a price','Use kostet for one item and kosten for several. German price labels use a decimal comma.','Was kostet das Hemd? Was kosten die Schuhe?','How much is the shirt? How much are the shoes?','Ask the price of two things and request a different size.'],
 ['Where or where to?','Wo asks about a place. Wohin asks about a destination. Listen for the extra syllable hin.','Wo ist der Zug? Wohin fährt er?','Where is the train? Where is it going?','Ask for the station, then buy a return ticket to a city of your choice.'],
 ['Describe a location','Use the dative with in and auf when answering wo. In dem often becomes im.','Das Buch liegt auf dem Tisch im Zimmer.','The book is on the table in the room.','Choose two objects in your room. Say where each one is.'],
 ['Talk about availability','Können expresses ability or availability. With ich, use kann, then put the other verb at the end.','Ich kann am Freitag arbeiten.','I can work on Friday.','Tell a colleague when you can work and when you cannot.'],
 ['Ask for a time','Use Haben Sie …? to make a formal yes-or-no question. Put the verb before the person.','Haben Sie morgen einen Termin frei?','Do you have an appointment available tomorrow?','Call an office and ask for an appointment. Suggest a different time.'],
 ['Make an invitation','A yes-or-no invitation starts with the verb. Accept with gern or soften a refusal with leider.','Kommst du mit? Ja, gern!','Are you coming along? Yes, gladly!','Invite a friend to the cinema, then play the friend and decline politely.'],
 ['Say what you enjoy','Put gern after the verb to express enjoyment. Lieber expresses a preference between alternatives.','Ich lese gern, aber ich schwimme lieber.','I like reading, but I prefer swimming.','Name two hobbies and say which you prefer in bad weather.'],
 ['Ask for help','Use Können Sie mir helfen? when speaking to someone you do not know. Follow it with a short description of the problem.','Können Sie mir helfen? Mein Handy ist weg.','Can you help me? My phone is missing.','Describe a lost item and say where you last saw it.'],
 ['Link two events','Use und to connect two simple ideas. With deshalb at the start of a new sentence, put the verb directly after it.','Mein Bus kommt später. Deshalb warte ich hier.','My bus is coming later. That’s why I’m waiting here.','Leave a message for a friend. Say you are delayed and give a new meeting time.']
]
