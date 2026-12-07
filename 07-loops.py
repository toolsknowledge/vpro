# loops
# iteration of lists, tuples, dictionaries and sets

# Example - 1
# for i in range(10):     # 0 included and 10 excluded
#     print(i,end=" | ")

# for x in range(1,10):   # 1 included and 10 excluded
#     print(x)

# for x in range(1,10,2):     # 1 included and 10 excluded and step: 2
#     print(x)                # 1 3 5 7 9

# for i in range(9,0,-2):
#     print(i)



# Example-2
# for i in range(10):
#     if i == 5:
#         # break     # 0 1 2 3 4
#         continue    # 0 1 2 3 4 6 7 8 9
#     print(i)


# Example - 3
# for i in range(10):
#     pass
# pass - no business logic


# Example-4
# for i in range(5):
#     pass

# print(i)        # 4


# Example-5
# for i in range(5):
#     print(i)
# else:
#     print("for loop execution completed !!!")       # 0 1 2 3 4 for loop execution completed !!!


# Example-6
# for i in range(5):
#     if i == 3:
#         break
#     print(i)
# else:
#     print("Hello")


# Example - 7
# while loop
# i = 1 # initilization
# while i <= 5:
#     print(i)
#     i += 1    # i = i + 1


# Example - 8
# list1 = [10,20,30,40,50]
# list2 = [100,200,300,400,500]

# for element in list1:
#     print(element, end=" ")

# for index,element in enumerate(list2):
#     print(index,element,sep="--->")

# for element1,element2 in zip(list1,list2):
#     print(element1, element2, sep=" | ")



# Example-9
# for i in range(3):          # i = 0

#     for j in range(2):
#         print(i, j, sep="--->")


# Example-10
# for _ in range(10):
#     print( _ )

# _ = 100
# print( _ )


# Example - 11
day = 1
match day:
    case 0:
        print("Sunday !!!")
    case 1:
        print("Monday !!!")
    case 2:
        print("Tuesday !!!")
    case _:
        print("No Day !!!")