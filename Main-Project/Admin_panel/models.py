from django.db import models

# Create your models here.

class Login(models.Model):
    email =models.CharField(max_length=100)
    password =models.CharField(max_length=100)



class Home1(models.Model):
    l_name =models.CharField(max_length=100)
    spec =models.CharField(max_length=100)
    location =models.CharField(max_length=100)
    rating =models.CharField(max_length=100)
    experience =models.CharField(max_length=100)
    fees =models.CharField(max_length=100)


class Home2(models.Model):
    law_name =models.CharField(max_length=100)
    l_type =models.CharField(max_length=100)
    locat =models.CharField(max_length=100)
    lang =models.CharField(max_length=100)
    fee2 =models.CharField(max_length=100)


class Home3(models.Model):
    no_law =models.CharField(max_length=100)
    no_coun =models.CharField(max_length=100)
    no_spec =models.CharField(max_length=100)
    no_satis =models.CharField(max_length=100)


class Client_st(models.Model):
    desc = models.CharField(max_length=100)
    cl_name =models.CharField(max_length=100)
    cl_locat =models.CharField(max_length=1000)


class Browse_law(models.Model):
    n3 = models.CharField(max_length=100)
    type3 =models.CharField(max_length=100)
    rate3 =models.CharField(max_length=1000)
    exp3 =models.CharField(max_length=1000)
    fee3 =models.CharField(max_length=1000)

class Yr_estab(models.Model):
    yr_es = models.CharField(max_length=100)
    no_city =models.CharField(max_length=100)
    no_law =models.CharField(max_length=1000)
    no_clst =models.CharField(max_length=1000)


class Team_bh(models.Model):
    t_name = models.CharField(max_length=100)
    t_pos =models.CharField(max_length=100)
    t_desc =models.CharField(max_length=500)
    t_degree =models.CharField(max_length=100)
    t_locat =models.CharField(max_length=100)


class Profile(models.Model):
    p_init = models.CharField(max_length=10)
    p_name = models.CharField(max_length=100)
    p_type =models.CharField(max_length=100)
    p_locat =models.CharField(max_length=500)
    p_exp =models.CharField(max_length=100)
    p_rate =models.CharField(max_length=100)



class Pro_abt(models.Model):
    abt1 = models.CharField(max_length=10)
    edu = models.CharField(max_length=100)
    lang7 =models.CharField(max_length=100)
    pr_court =models.CharField(max_length=500)


class Pro_serv(models.Model):
    p_tit = models.CharField(max_length=10)
    p_desc = models.CharField(max_length=100)
    p_fees =models.CharField(max_length=100)


class Library(models.Model):
    l_tit = models.CharField(max_length=100)
    l_desc = models.CharField(max_length=1000)
    l_high =models.CharField(max_length=1000)

