import random

secret = random.randint(1,100)
def guestNumber(targ):
    guest = int(input("Guess a number between 1 and 100: "))
    while guest != targ:
        if targ>guest:
            print(f"{guest} is too low")
        else:
            print(f"{guest} is too high")
        guest = int(input("Guess a number between 1 and 100: "))
    print(f"{guest} is correct and secret number is {targ}")
guestNumber(secret)