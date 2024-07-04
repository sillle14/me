import { EntryType } from "../../components/pages/entryType";

const posts: Array<EntryType> = [
    {
        date: 'June 29th',
        day: 1,
        location: 'Boston, MA - Copenhagen, DK',
        content: [
            {
                type: 'p',
                text: 'We took a red eye to Copenhagen, and arrived to a beautiful day in the city. We spent some time walking around from our hotel, and got a delicious dinner outside followed by some really good gelato (I got chocolate and olive oil).'
            },
            {
                type: 'img',
                alt: 'Multicolored buildings with tents and outdoor dining from across a canal.',
                source: 'copenhagen',
                caption: 'Nyhavn'
            },
            {
                type: 'img',
                alt: 'Julia sitting at a table with a crepe and salmon.',
                vert: true,
                source: 'salmon',
                caption: 'Dinner outside at a cute cafe.'
            },
            {
                type: 'p',
                text: 'The fire alarm went off in our hotel at around 1am, which wasn\'t so bad for me as I already couldn\'t sleep! It was a false alarm, and we got back to bed fairly quickly.'
            },
            {
                type: 'img',
                alt: 'A firetruck and a crowd of people in front of a hotel.',
                source: 'firealarm',
                caption: ''
            },
        ]
    },
    {
        date: 'June 30th',
        day: 2,
        location: 'Copenhagen, DK - Lund, SE',
        content: [
            {
                type: 'p',
                text: 'It was raining today, and we tried our best to stay dry while walking to breakfast at Seks, which had delicious eggs and rolls from a 120 year old (!) sourdough starter. We later got a cardamom bun and strawberry pastry from Juno the Bakery. Since it was still raining pretty hard, we went to the closest museum, which was the Brumleby museum, in a social housing complex originally built as housing for the poor to avoid unhygienic conditions during the 1853 Copenhagen cholera epidemic. It was fairly random to end up there (and lucky, it\'s only open 4 hours a week!), but cool to see and hear about this small part of the city\'s history.'
            },
            {
                type: 'img',
                alt: 'A building with a yellow first floor and white second floor along a small street.',
                source: 'brumleby',
                caption: 'Brumleby',
                vert: true
            },
            {
                type: 'img',
                alt: 'Old documents on a wooden desk.',
                source: 'desk',
                caption: 'A desk preserved from one of the original shops in Brumleby.'
            },
            {
                type: 'p',
                text: 'After grabbing some smørrebrød for lunch, we caught the train to Lund, Sweden where we met up with Elisabeth and my parents. Elisabeth had just finished her first year of grad school, the last part of which was in Lund.'
            },
            {
                type: 'img',
                alt: 'Lewis, Elisabeth, John, and Barbra around a multicolored Lund sign in a plaza.',
                source: 'lund',
                caption: ''
            },
        ]
    },
    {
        date: 'July 1st',
        day: 3,
        location: 'Lund, SE - Käringön, SE',
        content: [
            {
                type: 'p',
                text: 'We rented a car and drove up the coast of Sweden today, making our way to the ferry to the island of Käringön. It was a beautiful sunny day and there were stunning views from the boat.'
            },
            {
                type: 'img',
                alt: 'Red buildings along the water including Hotell Käringön.',
                source: 'arrive-karingon',
                caption: 'Arriving on the ferry',
            },
            {
                type: 'p',
                text: 'The island was really picturesque, with a bunch of houses clustered around the ferry terminal, but most of the island just rocky with wildflowers and lichen. After walking to our AirBnb, we explored the back of the island before having a lovely seafood dinner on the water.'
            },
            {
                type: 'img',
                alt: 'Pink flowers in the foreground in front of rocks and a bathhouse.',
                source: 'karingon-flowers',
                caption: ''
            },
            {
                type: 'img',
                alt: 'White buildings with orange roofs on the coast of an island.',
                source: 'karingon-house',
                caption: ''
            },
        ]
    },
    {
        date: 'July 2nd',
        day: 4,
        location: 'Käringön, SE',
        content: [
            {
                type: 'p',
                text: 'We had a relaxed day on the island today. We walked to the end of the island and checked out the bathing area which had a diving board! There were a lot of jellyfish around, so we didn\'t jump in from the diving board, but I still managed a quick dip unstung off of a nearby rock.'
            },
            {
                type: 'img',
                alt: 'White letters on a rock with an arrow to "BAD".',
                source: 'karingon-bath',
                caption: 'Trail to the bathing area',
            },
            {
                type: 'img',
                alt: 'Jellyfish and seaweed.',
                source: 'jellyfish',
                caption: 'Yikes!',
            },
            {
                type: 'p', 
                text: 'We got some crayfish for lunch and some fish to grill for dinner at the fish market.'
            },
            {
                type: 'img',
                alt: 'John holding crayfish in front of Julia and Lewis and Julia laughing.',
                source: 'crayfish',
                caption: 'The crayfish were delicious!'
            },
            {
                type: 'img',
                alt: 'A dinner table with cod, potatoes, carrots and asparagus.',
                source: 'homemade-dinner',
                caption: 'Grilled fish dinner',
                vert: true
            },
        ]
    },
    {
        date: 'July 3rd',
        day: 5,
        location: 'Käringön, SE - Oslo, NO',
        content: [
            {
                type: 'p',
                text: 'We walked across the rocks one more time before leaving the island to drive further up the coast to Norway.'
            },
            {
                type: 'img',
                alt: 'Elisabeth, Barbra, John, Lewis, and Julia against a background of rocks and the ocean.',
                source: 'family-karingon',
                caption: '',
            },
            {
                type: 'img',
                alt: 'View from the back of a ferry with the Swedish flag and Käringön in the background.',
                source: 'leaving-karingon',
                caption: 'View from the ferry leaving Käringön',
            },
            {
                type: 'p', 
                text: 'We had lunch at a small cafe and tried the Swedish dish Flying Jacob, which has chicken, cream, bacon, chili sauce, peanuts, and bananas(!).'
            },
            {
                type: 'img',
                alt: 'Flying jacob with rice and salad.',
                source: 'flying-jacob',
                caption: 'It was delicious!'
            },
            {
                type: 'p', 
                text: 'We drove north to Oslo, and walked around a bit through downtown.'
            },
            {
                type: 'img',
                alt: 'The Oslo Opera House.',
                source: 'oslo-operahouse',
                caption: 'The Oslo Opera House',
            },
        ]
    },
]

export default posts