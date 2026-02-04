Representing the Board

With 64 squares:
    Each square has a single predetermined color
    There are 12 unique pieces (Rook, Knight, Bishop, King, Queen, Pawn, Black or White) along with an empty state
    Therefor, each tile should be able to hold 13 unique states

Ideally, a 128 digit number could hold all the information: 00-12 for each tile, 64 tiles.

Of course, a simple way to think about this is as an array:
[
    00,01,02,03,04,05,06,07,
    xx,xx,xx,xx,xx,xx,xx,xx,
    57,58,59,60,61,62,63,64
]
This would mean square h1 is number 63 in the array. I know there are better ways to handle this, but I'll worry about that later.