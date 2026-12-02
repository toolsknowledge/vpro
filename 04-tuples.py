# tuple - collection of hetrogeneous elements called as "tuple"
# supports indexes also (positive index(0) & negative index(-1))
# immutable
# () / tuple() constructor

# Example-1
# t1 = (10,20,30,40,50)
# unpack to e1,e2,e3,e4,e5


# Example-2
# t1 = (100,200,300,400,500)
# e1, *list1, e5 = t1
# # list1 = [200,300,400]
# e2,*list2 = list1


# Example-3
# import sys
# list1 = [10,20,30,40,50]
# t1 = (10,20,30,40,50)
# print(sys.getsizeof(list1))     # 104
# print(sys.getsizeof(t1))        # 80


# Example-4
# t1 = 10,20,30,40,50
# print(type(t1))     # <class 'tuple'>

# t2 = 10
# print(type(t2))     # <class 'int'>

# t3 = 100,
# print(type(t3))     # <class 'tuple'>



# Example-5
# t1 = 10,20,30,40,50,10,30
# max()
# min()
# len()
# sum()
# count()   Ex. t1.count(10)
# index()   Ex. t1.index(30)


# Example-6
# t1 = 10,50,20,40,30
# t2 = sorted(t1)     # immutable function
# print(t2)           # [10, 20, 30, 40, 50]
# print(t1)           # (10, 50, 20, 40, 30)



# Example-7
# t1 = 100,200,300,400,500
# search 300 with "in" operator
# search 3000 with "not in"
# search 500 with "not in"


# Example-8
# t1 = 100,200,300,400,500
# 100,300,500
# 100,400
# 500,400,300,200,100
# 500,300,100
# 500,200


# Example-9
# t1 = 100,200,300,400,500
# 100 with positive
# 200 with negative 
# 300 with positive
# 400 with negative
# 500 with positive
# print(t1[0:2])
# print(t1[0:4])
# print(t1[:3])       # 0:3   
# print(t1[2:])
# print(t1[:1+1+1])   # 0:3
# print(t1[1:3])
# print(t1[-2:])
# print(t1[-4:])
# print(t1[-5:])
# print(t1[-5:-2])


# Example-10
# t1 = 10,20,30,40,50
# list1 = list(t1)        # list() constructor (tuple - list)
# print(list1)

# t2 = tuple(list1)       # tuple() constructor (list - tuple)
# print(t2)


# Example-11 (swaping)
# x = 200
# y = 100
# y,x = x,y


# Example-12
def calc():
    return 100+100,100-100,100*100,100/100

add,sub,mul,div = calc()
print(add,sub,mul,div)