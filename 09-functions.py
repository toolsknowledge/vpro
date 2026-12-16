# particular business logic called as function (or) set of statements also called as function
# functions are used to "reuse" the business logic
# "def" is the keyword used to define the function
# "pass" is the keyword, used to create empty functions

# Example-1
# def greet():
#     print("welcome to greet functions !!!")

# greet()
# greet()
# greet()
# greet()
# greet()



# Example - 2
# def addition():
#     num1 = 200
#     num2 = 100
#     res = num1 + num2
#     print(f"Addition : {res}")

# addition()


# Example - 3
# def addition():
#     num1 = 200
#     num2 = 100
#     res = num1 + num2
#     return f"Addition : {res}"

# x = addition()
# print(x)


# Example - 4
# def addition(num1,num2):
#     res = num1 + num2
#     print(f"Addition : {res}")

# addition(200,100)



# Example-5
# def addition(num1,num2):
#     res = num1 + num2
#     return f"Addition : {res}"

# x = addition(200,100)
# print(x)

# no parameters - no return
# no parameters - with return
# with parameters - no return
# with parameters - with return


# subtraction
# square of a number
# even / odd number

# Example-6
# no parameters - no return type
# def login():
#     username = "vpro"
#     password = "vpro@123"
#     if username == "vpro" and password == "vpro@123":
#         print("Login Success !!!")
#     else:
#         print("Login Fail")
# login()

# Example - 7
# no parameters - with return
# def login():
#     username = "vpro"
#     password = "vpro@123"
#     result = ""
#     if username == "vpro" and password == "vpro@123":
#         result = "Login Success"
#     else:
#         result = "Login Fail"
#     return result
# x = login()
# print(x)


# Example-8
# with parameters - no return
# def login(username,password):
#     if username == "vpro" and password == "vpro@123":
#         print("Success !!!")
#     else:
#         print("Fail")
# login("vpro","vpro@123")

# with parameters - with return type


# variable - length parameters
# we will represent with the help of "*"
# only one variable - length parameters are allowed
# position must be last
# def test(*nums):
#     print( sum(nums) )


# test(10,20,30,40,50)

# max
# min
# mean
# sum
# len


# Example - 10
# Err
# def test(*param1, *param2):
#     pass


# Example - 11
# Err
# def test(*param1, param2):
#     pass


# keyword - length parameters
# ** used to create the keyword - length parameters
# because of ** parameter converted to dictionary
# we are able to pass "only one" keyword - length parameter
# keyword - length parameter always "last" in parameters list

# Example - 12
# def test_func(**param1):
#     print(param1)

# test_func(name="std1",age=20,marks=90)

# Example - 13
# Err
# def test_func(**param1,**param2):
#     pass


# Example-14
# Err
# def test_func(**param1,param2,param3):
#     pass


# Example - 15
# param1 & param2 - normal parameters / positional parameters
# param3 - tuple parameter / variable-length parameter
# param4 - dictionary parameter / keyword - length parameter
# def test_func(param1,param2,*param3,**param4):
#     print(param1, param2, param3, param4)

# test_func(100,200,300,400,500,num1=600,num2=700)


# Example - 16
# default parameters in functions
# while defining the functions, we are initilizing parameters called as default parameters in functions
# def addition(num1=200,num2=100):
#     res = num1 + num2
#     print(res)

# addition()
# addition(2000,1000)
# addition(20000)
# addition(num2=10000)
# addition("Hello")


# Example - 17
# keyword parameters in functions
# def addition(num1,num2):
#     print(num1 + num2)

# addition(num1=200, num2=100)
# addition(num2=1000,num1=2000)
# addition(100)     # Err
# addition(num2=100)    # Err


# Example - 18
# param1 - positional / normal
# param2 - default
# param3 - tuple / variable length
# param4 - dictionary / keuword length parameters
# def test_func(param1,param2="Hello",*param3,**param4):
#     print(param1, param2, param3, param4)

# test_func()     # Err
# test_func(100)
# test_func(10,20,30,40,50,60,70,80,90,100,num1=110,num2=120)


# Example - 19
# "*" we can call keyword only argument sepearator
# before positional separator, parameters may be either positional (or) keyword
# after positional separator, parameters must be keyword parameters
# def test_func(param1,*,param2,param3):
#     print(param1, param2, param3)

# test_func(100,param2=200,param3=300)
# test_func(100,200,300)
# test_func(100,param3=300,param2=200)
# test_func(param1=100,param2=200,param3=300)


# Example - 20
# / - positional only separator
# def test_func(param1,param2,/):
#     print(param1, param2)

# test_func(100,200)
# test_func(param1=100,param2=200)      # Err
# test_func(param1=100,200)               # Err
# test_func(100,param2=200)             # Err


# tuple
# dictionary
# default
# keyword parameters
# keyword only argument sepearator
# positional only argument sepearator


# lambda functions
# function without name called as lambda functions
# "lambda" is the keyword, used to create lambda functions

# Example - 21
# x = lambda num1:num1*num1
# res = x(2)
# print(res)


# write logic for cube of a number


# Example-22
# add = lambda num1,num2:num1+num2
# res = add(200,100)
# print(res)


# add three numbers
# subtraction
# multiplication
# division

# Example - 23
# max = lambda a,b: a if a>b else b
# res = max(200,100)
# print(res)

# find max among three
# find even/odd number


# Example - 24
# map() is the predefined function, used to manipulate either all list/tuple elements
# res = list(map(lambda num1:num1*10,[1,2,3,4,5]))
# print(res)


# [100,200,300,400,500] - [1,2,3,4,5]


# Example - 25
# filter()
# used to apply conditions on either list/tuple elements
# res = tuple( filter(lambda num1:num1>=30,(10,20,30,40,50)) )
# print(res)

# display only even numbers Ex. (1,2,3,4,5)


# Example - 26
# reduce()
# find the sum of either list / tuple elements
# from functools import reduce
# res = reduce(lambda num1,num2:num1+num2,[1,2,3,4,5])
# print(res)


# [100,200,300,400,500] --- (1,2,3,4,5) (map())
# (1,2) -- filter()
# 3 -- reduce()
# Example - 27
# from functools import reduce
# res = int( reduce(lambda num1,num2:num1+num2,
#                   tuple( filter(lambda num1:num1<=2,
#                                 tuple(map(lambda num1:num1/100,[100,200,300,400,500]))))))
# print(res)

# (1,2,3,4,5) --map()-- [100,200,300,400,500] ---filter()--- (300,400,500) ---reduce()--- 1200.0 ---int()---1200



# Recurssive Functions
# function calling itself called as Recursive Function
# Example - 28
# def count(n):              
#     if n == 0:
#         return
#     print(n)
#     count(n-1)

# count(5)


# Example - 29
# def fibo(n):
#     if n <= 1:
#         return n
#     return fibo(n-1) + fibo(n-2)

# print( fibo(6) )

# Generator functions
# used to execute the code line by line
# each line should start with "yield" keyword
# to continue the execution with new lines we will use next() function
# Example - 30
# def verify_tickets():
#     yield 1
#     yield 2
#     yield 3

# v = verify_tickets()
# print(next(v))
# print(next(v))
# print(next(v))
# print(next(v))

# for x in v:
#     print(x)


# nested function
# including one function inside the another function called as nested function
# Example-31
# def outer():
#     def inner():
#         print("Hello")
#     inner()                     # calling the inner func

# outer()         # calling the outer function


# Example - 32
# func def
# def test():
#     a = 10
#     b = 20
#     c = a + b
#     print(c)

# x = test
# x()

# Example - 33
# Closure - inner functions able to access the outer function data
def outer():
    message = "Hello"

    def inner():
        print(message)

    return inner

x = outer()
x()