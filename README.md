
Hey I'm hamza if you someone ever read this than i'm starting to build a sqlite clone to understand b-trees better. 
I hope i will complete it and lets go lets get started

Step 1:
    print the page size, it is simple just use the buffer to read the file size in bytes using big endian and provided offset(number of bytes to skip before it should start reading it) 0<=offset<=buffer.length-2(keep that in mind)

Step 2:
    print the number of tables
    everything in sqlite is stored in sqlite_schema table so i'm gonna query it to see the next step
    after hour of quarreling i figured it out
    the first one hundered bytes are database file header we don't care about that
    the real game starts from 100 and afterwards
    and 103 will give you the number of tables

Step 3:
    it is a hard step really tbh i have to figure out the number of cells 
    so we can get to the cell pointer array
    