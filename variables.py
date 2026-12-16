# variables are used to store the data
# String, Integer, Float, Boolean,List, tuple, dictionary, Set, None
# String - collection of "characters" called as "String"
# "" (double quotes), ''(single quotes) and """ """ (triple quotes)
#  """ """ (triple quotes) used to represent the paragraphs

# Example - 1
# msg = "VPro"
# print(msg)

# Example - 2
# sub = "FDE"
# msg = f"Welcome to {sub}"
# print(msg)


# Example-3
# sub = "Agentic AI"
# version = 1.0
# msg = f"{sub} current version is {version}"
# print(msg)


# Example-4
# x = 200
# y = 100
# statement = "num1 value is {} and num2 value is {}".format(x,y)
# print(statement)


# Example-5
# frontend = "ReactJS"
# backend = "FastAPI"
# database = "Postgress"
# AI = "agentic ai"
# cloud = "Multi Cloud"
# fde = f"""
#     Frontend : {frontend}
#     Backend : {backend}
#     database : {database}
#     AI : {AI}
#     cloud : {cloud}
# """
# print(fde)


# Example - 6
# str = "Hello"
# print(str[0])
# print(str[-5])
# print(str[4])
# print(str[-4])
# print(str[::2]) # skip 1 character
# print(str[::3]) # skip 2 character
# print(str[::-1])
# print(str[::-2])
# print(str[::-3])

# Example-7
# str = "Welcome"
# print(str[0:3])
# print(str[0:4])
# print(str[:2])
# print(str[3:])
# print(str[:1+1])
# print(str[1:4])
# print(str[-2:])
# print(str[-4:])
# print(str[-7:-5])


# Example - 8
# Strings are immutable
# we can't modify
# str = "Hello"
# str[0] = "h"


# Example - 9
# str = "Hello"
# res = "h" + str[1:]
# print(res)


# Integer
# whole number called as Integer
# Example - 10
# num1 = 200
# num2 = 100
# add = num1 + num2
# print(f"Addition : {add}")
# Sub
# Mul
# Div
# Square of a num1
# Cube of a num2

# Example - 11
# num1 = 2
# res = num1 ** 3
# print(f"{num1} power 3 : {res}")

# float
# fractional numbers called as float
# Example-12
# x = 0.1
# y = 0.2
# z = x + y
# print(z)        # 0.30000000000000004


# bool
# True & False (True - T should be Capital) (False - F Should be Capital)
# bool is the child datatype of int datatype
# True - 1 & False - 0
# Example - 13
# flag = True
# flag1 = False 
# res = "Agentic AI" if flag else "FDE"
# print(res)

# res1 = "Agentic AI" if flag1 else "FDE"
# print(res1)


# Example - 14
# print(1 + True)
# print(True + True)
# print(True + 1 + False + True)
# print(True / False)     # Err: ZeroDivisionError: division by zero
# print(False / True)


# Example - 15
# type() is the predefined function, used to know the datatype
# print(  type("Hello") )     # <class 'str'>
# print( type(100) )          # <class 'int'>
# print( type(100.12345) )    # <class 'float'>
# print( type(True) )         # <class 'bool'>
# print( isinstance(1,int) )  # True
# print( isinstance(True,int) )   # True


# Example - 16
# sep is the tokentizer, used to include separator between variables
# sub1 = "gen ai"
# sub2 = "agentic ai"
# print(sub1, sub2,sep=" ⇒ ")


# Example - 17
# end is the tokenizer, used to display result in single line with multiple print statements
# x = 200
# y = 100
# print(x,end=" ")
# print(y)


# Example - 18
# large number among two numbers
# num1 = 200
# num2 = 100
# res = num1 if num1>num2 else num2
# print(res)


# Example - 19
# large number among three numbers
# num1 = 100
# num2 = 200
# num3 = 300

# res = num1 if (num1>num2) and (num1>num3) else num2 if (num2>num3) else num3
# print(res)


# Example-20
# num = 12.34567
# print(f"{num:.2f}")
# print(type(f"{num:.1f}"))       # <class 'str'>

# print(format(num,".2f"))
# print(type(format(num,".1f")))


# str = "python"
# print( str[1:5:2] )        # yh


# list
# collection of "hetrogeneous" elements called as "list"
# [] / list() constructor
# mutable
# list supports both "positive" and "negative" indexes
# Example - 21
# list1 = [10,20,30,40,50]
# print(list1[0])             # 10
# print(list1[-1])            # 50
# print(list1[::2])           # [10, 30, 50]
# print(list1[::3])           # [10, 40]
# print(list1[::-1])          # [50, 40, 30, 20, 10]
# print(list1[::-2])          # [50, 30, 10]
# print(list1[::-3])          # [50, 20]
# print(list1[0:2])           # 0 - included and 2 - excluded
# print(list1[3:])
# print(list1[-3:])


# Example - 22
# list2 = [1,10,100,1000,10000]
# list2[0] = 2
# print(list2)        # [2, 10, 100, 1000, 10000]

# Example - 23
# list3 = [10,50,20,40,30]
# print( max(list3) )
# print( min(list3) )
# print( len(list3) )
# print( sum(list3) )
# print( sum(list3) / len(list3) )
# x = sorted(list3)           # sorted() function is immutable function
# print(x)                    # [10, 20, 30, 40, 50]
# print(list3)                # [10, 50, 20, 40, 30]


# Example - 24
# list4 = [1,5,2,4,3]
# list4.sort()            # sort() function is mutable
# print(list4)            # [1, 2, 3, 4, 5]


# differences between sorted() and sort()
# """
#         sorted()                        sort()
#     global function                 related only lists
#     immuable                        mutable
# """

# tuple
# collection of "hetrogeneous" elements called as "tuple"
# () / tuple() constructor
# immutable
# list supports both "positive" and "negative" indexes

# Example - 25
# t1 = (10,20,30,40,50)
# print(t1[0])
# Repeat All Operations like Example - 21


# Example - 26
# t2 = (10,20,30,40,50)
# t2[0] = 100         # TypeError


# Example - 27
# t3 = (10,50,20,40,30)
# max(), min(), len(), sum(), average(), sorted() Ref: Example - 23


# Example - 28
# import sys
# list1 = [1,2,3,4,5]
# t1 = (1,2,3,4,5)
# print(sys.getsizeof(list1))     # 104
# print(sys.getsizeof(t1))        # 80

"""
   list & tuple

   list                                     tuple
   ****************************************************
   collection of hetrogeneous           collection of hetrogeneous elements
   elements 

   supports both positive/negative      supports both positive/negative indexes
   indexes

   [] / list()                          () / tuple()

   mutable                              immutable

   coupies more memory                  ocupies less memory
"""


# dictionary
# representing data in the form of a key & value pairs
# {} / dict() constructor
# keys must be immutable
# values must be mutable
# Example - 29
# d1 = {
#     "frontend" : "ReactJS",
#     "backend" : "FastAPI",
#     "database" : "MongoDB"
# }
# print( d1.keys() )
# print( d1.values() )
# print( d1.items() )
# print( d1["frontend"] )
# FastAPI
# MongoDB


# Set
# never allows duplicates
# hetrogeneous
# {} / set() constructor
# unordered
# wont supports indexes
# Example - 30
# s1 = {1,1,2,3}
# print(s1)       # {1, 2, 3}         {1,3,2}

# s2 = {1,True,1.0}
# print(s2)           # {1}

# s3 = {"VPro","VPro","vpro"}
# print(s3)           # {'VPro', 'vpro'}


# s4 = {}             # <class 'dict'>
# print(type(s4))


# s5 = set()
# print(type(s5))         # <class 'set'>

# Example - 31
# None
# emp = None
# print(emp)