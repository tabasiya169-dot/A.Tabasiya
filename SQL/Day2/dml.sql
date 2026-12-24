
create database govoffice;
use govoffice;
create table gov_office(
staffid int primary key auto_increment,
staffname varchar(20),
staffsalary varchar(20),
staffage varchar(20)
);
drop table gov_office
insert into gov_office (staffname,staffsalary,staffage)
values("Sameera","40000","28");
insert into gov_office (staffname,staffsalary,staffage)values("Fousiya",50000,25);
insert into gov_office (staffname,staffsalary,staffage)values("tabasiya",35000,25);
insert into gov_office (staffname,staffsalary,staffage)values("famitha",20000,38);
insert into gov_office (staffname,staffsalary,staffage)values("ashvi",70000,22);
insert into gov_office (staffname,staffsalary,staffage)values("archana",55000,41);
insert into gov_office (staffname,staffsalary,staffage)values("suba",58000,25);
insert into gov_office (staffname,staffsalary,staffage)values("sheeran",33000,29);

select * from gov_office;
