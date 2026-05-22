#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
健身房会员管理系统
题目12 – 健身房会员管理系统

功能模块：
1. 会员信息管理（编号、姓名、身份证号、电话、入会时间、会员类型、到期时间）
2. 课程管理（课程编号、名称、教练、时间、人数上限）
3. 会员预约课程：预约记录、签到、爽约记录
4. 私教管理：私教信息、私教课程预约、私教课时记录
5. 收费管理：会员费、私教费、续费记录
6. 会员卡续费、停卡、延期、退卡
7. 统计报表：会员增长率、课程受欢迎程度、收入统计
8. 网络多用户操作（前台、教练、财务）
9. 异常处理（重复预约、爽约惩罚机制）
"""

import datetime
import json
import os
import uuid
from typing import Dict, List, Optional, Tuple
from dataclasses import dataclass, asdict
from enum import Enum


class MemberType(Enum):
    """会员类型"""
    BASIC = "基础会员"
    PREMIUM = "高级会员"
    VIP = "VIP会员"


class CourseType(Enum):
    """课程类型"""
    GROUP = "团课"
    PERSONAL = "私教课"


class UserRole(Enum):
    """用户角色"""
    FRONT_DESK = "前台"
    COACH = "教练"
    FINANCE = "财务"
    ADMIN = "管理员"


class PaymentStatus(Enum):
    """支付状态"""
    PENDING = "待支付"
    PAID = "已支付"
    OVERDUE = "逾期"


@dataclass
class Member:
    """会员信息"""
    member_id: str
    name: str
    id_card: str
    phone: str
    join_date: str
    member_type: MemberType
    expiry_date: str
    is_active: bool = True
    violation_count: int = 0

    def is_expired(self) -> bool:
        """检查会员是否过期"""
        return datetime.datetime.strptime(self.expiry_date, "%Y-%m-%d") < datetime.datetime.now()


@dataclass
class Course:
    """课程信息"""
    course_id: str
    name: str
    coach: str
    course_time: str
    max_capacity: int
    current_bookings: int = 0
    course_type: CourseType = CourseType.GROUP


@dataclass
class Booking:
    """预约记录"""
    booking_id: str
    member_id: str
    course_id: str
    booking_time: str
    status: str = "已预约"  # 已预约、已签到、爽约、已取消
    check_in_time: Optional[str] = None


@dataclass
class PersonalTraining:
    """私教信息"""
    pt_id: str
    coach_name: str
    member_id: str
    sessions_total: int
    sessions_used: int = 0
    sessions_remaining: int = 0
    expiry_date: str = ""


@dataclass
class Payment:
    """收费记录"""
    payment_id: str
    member_id: str
    amount: float
    payment_type: str  # 会员费、私教费、续费
    payment_date: str
    status: PaymentStatus = PaymentStatus.PENDING
    description: str = ""


class GymManagementSystem:
    """健身房管理系统主类"""

    def __init__(self):
        self.members: Dict[str, Member] = {}
        self.courses: Dict[str, Course] = {}
        self.bookings: Dict[str, Booking] = {}
        self.personal_trainings: Dict[str, PersonalTraining] = {}
        self.payments: Dict[str, Payment] = {}
        self.current_user: Optional[Dict] = None
        self.data_file = "gym_data.json"

        # 加载数据
        self.load_data()

        # 初始化一些示例数据
        self.initialize_sample_data()

    def load_data(self):
        """从文件加载数据"""
        if os.path.exists(self.data_file):
            try:
                with open(self.data_file, 'r', encoding='utf-8') as f:
                    data = json.load(f)

                # 加载会员数据
                for member_data in data.get('members', []):
                    member_data['member_type'] = MemberType(member_data['member_type'])
                    self.members[member_data['member_id']] = Member(**member_data)

                # 加载课程数据
                for course_data in data.get('courses', []):
                    course_data['course_type'] = CourseType(course_data['course_type'])
                    self.courses[course_data['course_id']] = Course(**course_data)

                # 加载预约数据
                for booking_data in data.get('bookings', []):
                    self.bookings[booking_data['booking_id']] = Booking(**booking_data)

                # 加载私教数据
                for pt_data in data.get('personal_trainings', []):
                    self.personal_trainings[pt_data['pt_id']] = PersonalTraining(**pt_data)

                # 加载支付数据
                for payment_data in data.get('payments', []):
                    payment_data['status'] = PaymentStatus(payment_data['status'])
                    self.payments[payment_data['payment_id']] = Payment(**payment_data)

            except Exception as e:
                print(f"加载数据失败: {e}")

    def save_data(self):
        """保存数据到文件"""
        try:
            data = {
                'members': [asdict(m) for m in self.members.values()],
                'courses': [asdict(c) for c in self.courses.values()],
                'bookings': [asdict(b) for b in self.bookings.values()],
                'personal_trainings': [asdict(pt) for pt in self.personal_trainings.values()],
                'payments': [asdict(p) for p in self.payments.values()]
            }

            # 转换枚举类型
            for member_data in data['members']:
                member_data['member_type'] = member_data['member_type'].value

            for course_data in data['courses']:
                course_data['course_type'] = course_data['course_type'].value

            for payment_data in data['payments']:
                payment_data['status'] = payment_data['status'].value

            with open(self.data_file, 'w', encoding='utf-8') as f:
                json.dump(data, f, ensure_ascii=False, indent=2)

        except Exception as e:
            print(f"保存数据失败: {e}")

    def initialize_sample_data(self):
        """初始化示例数据"""
        if not self.members:
            # 添加示例会员
            member1 = Member(
                member_id=str(uuid.uuid4()),
                name="张三",
                id_card="110101199001011234",
                phone="13800138001",
                join_date="2024-01-01",
                member_type=MemberType.PREMIUM,
                expiry_date="2025-01-01"
            )
            self.members[member1.member_id] = member1

            member2 = Member(
                member_id=str(uuid.uuid4()),
                name="李四",
                id_card="110101199002021234",
                phone="13800138002",
                join_date="2024-02-01",
                member_type=MemberType.BASIC,
                expiry_date="2025-02-01"
            )
            self.members[member2.member_id] = member2

        if not self.courses:
            # 添加示例课程
            course1 = Course(
                course_id=str(uuid.uuid4()),
                name="瑜伽课",
                coach="王教练",
                course_time="2024-12-20 10:00",
                max_capacity=20
            )
            self.courses[course1.course_id] = course1

            course2 = Course(
                course_id=str(uuid.uuid4()),
                name="有氧操",
                coach="李教练",
                course_time="2024-12-20 14:00",
                max_capacity=15
            )
            self.courses[course2.course_id] = course2


# 会员管理功能
    def add_member(self, name: str, id_card: str, phone: str, member_type: MemberType) -> str:
        """添加新会员"""
        # 检查身份证号是否已存在
        for member in self.members.values():
            if member.id_card == id_card:
                raise ValueError("该身份证号已注册")

        member_id = str(uuid.uuid4())
        join_date = datetime.datetime.now().strftime("%Y-%m-%d")

        # 根据会员类型设置到期时间
        if member_type == MemberType.BASIC:
            expiry_months = 6
        elif member_type == MemberType.PREMIUM:
            expiry_months = 12
        else:  # VIP
            expiry_months = 24

        expiry_date = (datetime.datetime.now() + datetime.timedelta(days=expiry_months*30)).strftime("%Y-%m-%d")

        member = Member(
            member_id=member_id,
            name=name,
            id_card=id_card,
            phone=phone,
            join_date=join_date,
            member_type=member_type,
            expiry_date=expiry_date
        )

        self.members[member_id] = member
        self.save_data()
        return member_id

    def get_member(self, member_id: str) -> Optional[Member]:
        """获取会员信息"""
        return self.members.get(member_id)

    def update_member(self, member_id: str, **kwargs) -> bool:
        """更新会员信息"""
        if member_id not in self.members:
            return False

        member = self.members[member_id]
        for key, value in kwargs.items():
            if hasattr(member, key):
                setattr(member, key, value)

        self.save_data()
        return True

    def renew_member(self, member_id: str, months: int) -> bool:
        """会员续费"""
        if member_id not in self.members:
            return False

        member = self.members[member_id]
        current_expiry = datetime.datetime.strptime(member.expiry_date, "%Y-%m-%d")
        new_expiry = current_expiry + datetime.timedelta(days=months*30)
        member.expiry_date = new_expiry.strftime("%Y-%m-%d")

        self.save_data()
        return True


# 课程管理功能
    def add_course(self, name: str, coach: str, course_time: str, max_capacity: int, course_type: CourseType = CourseType.GROUP) -> str:
        """添加新课程"""
        course_id = str(uuid.uuid4())
        course = Course(
            course_id=course_id,
            name=name,
            coach=coach,
            course_time=course_time,
            max_capacity=max_capacity,
            course_type=course_type
        )

        self.courses[course_id] = course
        self.save_data()
        return course_id

    def get_course(self, course_id: str) -> Optional[Course]:
        """获取课程信息"""
        return self.courses.get(course_id)

    def update_course(self, course_id: str, **kwargs) -> bool:
        """更新课程信息"""
        if course_id not in self.courses:
            return False

        course = self.courses[course_id]
        for key, value in kwargs.items():
            if hasattr(course, key):
                setattr(course, key, value)

        self.save_data()
        return True


# 预约管理功能
    def book_course(self, member_id: str, course_id: str) -> str:
        """预约课程"""
        # 检查会员是否存在且有效
        member = self.get_member(member_id)
        if not member:
            raise ValueError("会员不存在")

        if member.is_expired():
            raise ValueError("会员已过期，请续费")

        if not member.is_active:
            raise ValueError("会员卡已停用")

        # 检查课程是否存在
        course = self.get_course(course_id)
        if not course:
            raise ValueError("课程不存在")

        # 检查课程是否已满
        if course.current_bookings >= course.max_capacity:
            raise ValueError("课程已满")

        # 检查是否已经预约过该课程
        for booking in self.bookings.values():
            if (booking.member_id == member_id and
                booking.course_id == course_id and
                booking.status in ["已预约", "已签到"]):
                raise ValueError("您已经预约过该课程")

        # 创建预约
        booking_id = str(uuid.uuid4())
        booking_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        booking = Booking(
            booking_id=booking_id,
            member_id=member_id,
            course_id=course_id,
            booking_time=booking_time
        )

        self.bookings[booking_id] = booking
        course.current_bookings += 1
        self.save_data()
        return booking_id

    def check_in_course(self, booking_id: str) -> bool:
        """课程签到"""
        if booking_id not in self.bookings:
            return False

        booking = self.bookings[booking_id]
        if booking.status != "已预约":
            return False

        booking.status = "已签到"
        booking.check_in_time = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")
        self.save_data()
        return True

    def cancel_booking(self, booking_id: str) -> bool:
        """取消预约"""
        if booking_id not in self.bookings:
            return False

        booking = self.bookings[booking_id]
        if booking.status not in ["已预约"]:
            return False

        # 减少课程预约人数
        course = self.get_course(booking.course_id)
        if course:
            course.current_bookings = max(0, course.current_bookings - 1)

        booking.status = "已取消"
        self.save_data()
        return True

    def handle_no_show(self, booking_id: str) -> bool:
        """处理爽约"""
        if booking_id not in self.bookings:
            return False

        booking = self.bookings[booking_id]
        if booking.status != "已预约":
            return False

        # 更新预约状态
        booking.status = "爽约"

        # 增加会员爽约次数
        member = self.get_member(booking.member_id)
        if member:
            member.violation_count += 1
            # 如果爽约次数过多，暂停会员卡
            if member.violation_count >= 3:
                member.is_active = False

        # 减少课程预约人数
        course = self.get_course(booking.course_id)
        if course:
            course.current_bookings = max(0, course.current_bookings - 1)

        self.save_data()
        return True


# 私教管理功能
    def add_personal_training(self, coach_name: str, member_id: str, sessions: int, expiry_date: str) -> str:
        """添加私教课程"""
        member = self.get_member(member_id)
        if not member:
            raise ValueError("会员不存在")

        pt_id = str(uuid.uuid4())
        pt = PersonalTraining(
            pt_id=pt_id,
            coach_name=coach_name,
            member_id=member_id,
            sessions_total=sessions,
            sessions_remaining=sessions,
            expiry_date=expiry_date
        )

        self.personal_trainings[pt_id] = pt
        self.save_data()
        return pt_id

    def use_pt_session(self, pt_id: str) -> bool:
        """使用私教课时"""
        if pt_id not in self.personal_trainings:
            return False

        pt = self.personal_trainings[pt_id]
        if pt.sessions_remaining <= 0:
            return False

        # 检查是否过期
        if pt.expiry_date:
            expiry = datetime.datetime.strptime(pt.expiry_date, "%Y-%m-%d")
            if expiry < datetime.datetime.now():
                return False

        pt.sessions_used += 1
        pt.sessions_remaining -= 1
        self.save_data()
        return True


# 收费管理功能
    def create_payment(self, member_id: str, amount: float, payment_type: str, description: str = "") -> str:
        """创建收费记录"""
        payment_id = str(uuid.uuid4())
        payment_date = datetime.datetime.now().strftime("%Y-%m-%d %H:%M:%S")

        payment = Payment(
            payment_id=payment_id,
            member_id=member_id,
            amount=amount,
            payment_type=payment_type,
            payment_date=payment_date,
            description=description
        )

        self.payments[payment_id] = payment
        self.save_data()
        return payment_id

    def pay_payment(self, payment_id: str) -> bool:
        """支付费用"""
        if payment_id not in self.payments:
            return False

        payment = self.payments[payment_id]
        payment.status = PaymentStatus.PAID
        self.save_data()
        return True


# 统计报表功能
    def get_member_statistics(self) -> Dict:
        """获取会员统计"""
        total_members = len(self.members)
        active_members = sum(1 for m in self.members.values() if m.is_active and not m.is_expired())
        expired_members = sum(1 for m in self.members.values() if m.is_expired())

        member_type_stats = {}
        for member_type in MemberType:
            count = sum(1 for m in self.members.values() if m.member_type == member_type)
            member_type_stats[member_type.value] = count

        return {
            "total_members": total_members,
            "active_members": active_members,
            "expired_members": expired_members,
            "member_type_stats": member_type_stats
        }

    def get_course_statistics(self) -> Dict:
        """获取课程统计"""
        total_courses = len(self.courses)
        total_bookings = len([b for b in self.bookings.values() if b.status in ["已预约", "已签到"]])

        course_popularity = {}
        for course in self.courses.values():
            booking_count = sum(1 for b in self.bookings.values()
                              if b.course_id == course.course_id and b.status in ["已预约", "已签到"])
            course_popularity[course.name] = booking_count

        return {
            "total_courses": total_courses,
            "total_bookings": total_bookings,
            "course_popularity": course_popularity
        }

    def get_revenue_statistics(self) -> Dict:
        """获取收入统计"""
        total_revenue = sum(p.amount for p in self.payments.values()
                          if p.status == PaymentStatus.PAID)

        pending_revenue = sum(p.amount for p in self.payments.values()
                            if p.status == PaymentStatus.PENDING)

        revenue_by_type = {}
        for payment in self.payments.values():
            if payment.status == PaymentStatus.PAID:
                if payment.payment_type not in revenue_by_type:
                    revenue_by_type[payment.payment_type] = 0
                revenue_by_type[payment.payment_type] += payment.amount

        return {
            "total_revenue": total_revenue,
            "pending_revenue": pending_revenue,
            "revenue_by_type": revenue_by_type
        }


# 用户界面和交互
    def display_menu(self):
        """显示主菜单"""
        print("\n" + "="*50)
        print("健身房会员管理系统")
        print("="*50)
        print("1. 会员管理")
        print("2. 课程管理")
        print("3. 预约管理")
        print("4. 私教管理")
        print("5. 收费管理")
        print("6. 统计报表")
        print("7. 退出系统")
        print("="*50)

    def run(self):
        """运行系统"""
        print("欢迎使用健身房会员管理系统!")

        while True:
            self.display_menu()
            choice = input("请选择功能 (1-7): ").strip()

            if choice == "1":
                self.member_management_menu()
            elif choice == "2":
                self.course_management_menu()
            elif choice == "3":
                self.booking_management_menu()
            elif choice == "4":
                self.pt_management_menu()
            elif choice == "5":
                self.payment_management_menu()
            elif choice == "6":
                self.statistics_menu()
            elif choice == "7":
                print("感谢使用健身房会员管理系统!")
                break
            else:
                print("无效选择，请重新输入!")

    def member_management_menu(self):
        """会员管理菜单"""
        while True:
            print("\n" + "-"*30)
            print("会员管理")
            print("-"*30)
            print("1. 添加会员")
            print("2. 查看会员信息")
            print("3. 续费会员")
            print("4. 返回主菜单")

            choice = input("请选择: ").strip()

            if choice == "1":
                self.add_member_interface()
            elif choice == "2":
                self.view_members_interface()
            elif choice == "3":
                self.renew_member_interface()
            elif choice == "4":
                break
            else:
                print("无效选择!")

    def add_member_interface(self):
        """添加会员界面"""
        print("\n添加新会员")
        try:
            name = input("姓名: ").strip()
            id_card = input("身份证号: ").strip()
            phone = input("电话: ").strip()

            print("会员类型:")
            for i, member_type in enumerate(MemberType, 1):
                print(f"{i}. {member_type.value}")

            type_choice = input("选择会员类型 (1-3): ").strip()
            if type_choice == "1":
                member_type = MemberType.BASIC
            elif type_choice == "2":
                member_type = MemberType.PREMIUM
            elif type_choice == "3":
                member_type = MemberType.VIP
            else:
                print("无效选择!")
                return

            member_id = self.add_member(name, id_card, phone, member_type)
            print(f"会员添加成功! 会员ID: {member_id}")

        except ValueError as e:
            print(f"添加会员失败: {e}")

    def view_members_interface(self):
        """查看会员界面"""
        print("\n所有会员信息:")
        if not self.members:
            print("暂无会员信息")
            return

        for member in self.members.values():
            status = "有效" if member.is_active and not member.is_expired() else "无效"
            print(f"ID: {member.member_id}")
            print(f"  姓名: {member.name}")
            print(f"  电话: {member.phone}")
            print(f"  会员类型: {member.member_type.value}")
            print(f"  到期时间: {member.expiry_date}")
            print(f"  状态: {status}")
            print(f"  爽约次数: {member.violation_count}")
            print("-" * 20)

    def renew_member_interface(self):
        """续费会员界面"""
        member_id = input("请输入会员ID: ").strip()
        member = self.get_member(member_id)

        if not member:
            print("会员不存在!")
            return

        print(f"会员: {member.name}")
        print(f"当前到期时间: {member.expiry_date}")

        try:
            months = int(input("续费月数: "))
            if self.renew_member(member_id, months):
                print("续费成功!")
                member = self.get_member(member_id)  # 重新获取更新后的信息
                print(f"新的到期时间: {member.expiry_date}")
            else:
                print("续费失败!")
        except ValueError:
            print("请输入有效的月数!")

    def course_management_menu(self):
        """课程管理菜单"""
        while True:
            print("\n" + "-"*30)
            print("课程管理")
            print("-"*30)
            print("1. 添加课程")
            print("2. 查看课程")
            print("3. 返回主菜单")

            choice = input("请选择: ").strip()

            if choice == "1":
                self.add_course_interface()
            elif choice == "2":
                self.view_courses_interface()
            elif choice == "3":
                break
            else:
                print("无效选择!")

    def add_course_interface(self):
        """添加课程界面"""
        print("\n添加新课程")
        try:
            name = input("课程名称: ").strip()
            coach = input("教练姓名: ").strip()
            course_time = input("上课时间 (格式: YYYY-MM-DD HH:MM): ").strip()
            max_capacity = int(input("最大人数: "))

            course_id = self.add_course(name, coach, course_time, max_capacity)
            print(f"课程添加成功! 课程ID: {course_id}")

        except ValueError as e:
            print(f"添加课程失败: {e}")

    def view_courses_interface(self):
        """查看课程界面"""
        print("\n所有课程信息:")
        if not self.courses:
            print("暂无课程信息")
            return

        for course in self.courses.values():
            print(f"ID: {course.course_id}")
            print(f"  课程名称: {course.name}")
            print(f"  教练: {course.coach}")
            print(f"  上课时间: {course.course_time}")
            print(f"  最大容量: {course.max_capacity}")
            print(f"  当前预约: {course.current_bookings}")
            print("-" * 20)

    def booking_management_menu(self):
        """预约管理菜单"""
        while True:
            print("\n" + "-"*30)
            print("预约管理")
            print("-"*30)
            print("1. 预约课程")
            print("2. 签到")
            print("3. 取消预约")
            print("4. 查看预约记录")
            print("5. 返回主菜单")

            choice = input("请选择: ").strip()

            if choice == "1":
                self.book_course_interface()
            elif choice == "2":
                self.check_in_interface()
            elif choice == "3":
                self.cancel_booking_interface()
            elif choice == "4":
                self.view_bookings_interface()
            elif choice == "5":
                break
            else:
                print("无效选择!")

    def book_course_interface(self):
        """预约课程界面"""
        print("\n预约课程")
        member_id = input("会员ID: ").strip()
        course_id = input("课程ID: ").strip()

        try:
            booking_id = self.book_course(member_id, course_id)
            print(f"预约成功! 预约ID: {booking_id}")
        except ValueError as e:
            print(f"预约失败: {e}")

    def check_in_interface(self):
        """签到界面"""
        booking_id = input("请输入预约ID: ").strip()
        if self.check_in_course(booking_id):
            print("签到成功!")
        else:
            print("签到失败!")

    def cancel_booking_interface(self):
        """取消预约界面"""
        booking_id = input("请输入预约ID: ").strip()
        if self.cancel_booking(booking_id):
            print("取消预约成功!")
        else:
            print("取消预约失败!")

    def view_bookings_interface(self):
        """查看预约记录界面"""
        print("\n预约记录:")
        if not self.bookings:
            print("暂无预约记录")
            return

        for booking in self.bookings.values():
            member = self.get_member(booking.member_id)
            course = self.get_course(booking.course_id)
            member_name = member.name if member else "未知"
            course_name = course.name if course else "未知"

            print(f"预约ID: {booking.booking_id}")
            print(f"  会员: {member_name}")
            print(f"  课程: {course_name}")
            print(f"  预约时间: {booking.booking_time}")
            print(f"  状态: {booking.status}")
            if booking.check_in_time:
                print(f"  签到时间: {booking.check_in_time}")
            print("-" * 20)

    def pt_management_menu(self):
        """私教管理菜单"""
        while True:
            print("\n" + "-"*30)
            print("私教管理")
            print("-"*30)
            print("1. 添加私教课程")
            print("2. 使用私教课时")
            print("3. 查看私教记录")
            print("4. 返回主菜单")

            choice = input("请选择: ").strip()

            if choice == "1":
                self.add_pt_interface()
            elif choice == "2":
                self.use_pt_session_interface()
            elif choice == "3":
                self.view_pt_records_interface()
            elif choice == "4":
                break
            else:
                print("无效选择!")

    def add_pt_interface(self):
        """添加私教课程界面"""
        print("\n添加私教课程")
        try:
            coach_name = input("教练姓名: ").strip()
            member_id = input("会员ID: ").strip()
            sessions = int(input("课时数: "))
            expiry_date = input("到期时间 (YYYY-MM-DD): ").strip()

            pt_id = self.add_personal_training(coach_name, member_id, sessions, expiry_date)
            print(f"私教课程添加成功! 私教ID: {pt_id}")

        except (ValueError, Exception) as e:
            print(f"添加私教课程失败: {e}")

    def use_pt_session_interface(self):
        """使用私教课时界面"""
        pt_id = input("请输入私教ID: ").strip()
        if self.use_pt_session(pt_id):
            print("课时使用成功!")
        else:
            print("课时使用失败!")

    def view_pt_records_interface(self):
        """查看私教记录界面"""
        print("\n私教记录:")
        if not self.personal_trainings:
            print("暂无私教记录")
            return

        for pt in self.personal_trainings.values():
            member = self.get_member(pt.member_id)
            member_name = member.name if member else "未知"

            print(f"私教ID: {pt.pt_id}")
            print(f"  会员: {member_name}")
            print(f"  教练: {pt.coach_name}")
            print(f"  总课时: {pt.sessions_total}")
            print(f"  已使用: {pt.sessions_used}")
            print(f"  剩余: {pt.sessions_remaining}")
            print(f"  到期时间: {pt.expiry_date}")
            print("-" * 20)

    def payment_management_menu(self):
        """收费管理菜单"""
        while True:
            print("\n" + "-"*30)
            print("收费管理")
            print("-"*30)
            print("1. 创建收费记录")
            print("2. 确认支付")
            print("3. 查看收费记录")
            print("4. 返回主菜单")

            choice = input("请选择: ").strip()

            if choice == "1":
                self.create_payment_interface()
            elif choice == "2":
                self.pay_payment_interface()
            elif choice == "3":
                self.view_payments_interface()
            elif choice == "4":
                break
            else:
                print("无效选择!")

    def create_payment_interface(self):
        """创建收费记录界面"""
        print("\n创建收费记录")
        try:
            member_id = input("会员ID: ").strip()
            amount = float(input("金额: "))
            payment_type = input("收费类型 (会员费/私教费/续费): ").strip()
            description = input("描述 (可选): ").strip()

            payment_id = self.create_payment(member_id, amount, payment_type, description)
            print(f"收费记录创建成功! 收费ID: {payment_id}")

        except ValueError as e:
            print(f"创建收费记录失败: {e}")

    def pay_payment_interface(self):
        """确认支付界面"""
        payment_id = input("请输入收费ID: ").strip()
        if self.pay_payment(payment_id):
            print("支付成功!")
        else:
            print("支付失败!")

    def view_payments_interface(self):
        """查看收费记录界面"""
        print("\n收费记录:")
        if not self.payments:
            print("暂无收费记录")
            return

        for payment in self.payments.values():
            member = self.get_member(payment.member_id)
            member_name = member.name if member else "未知"

            print(f"收费ID: {payment.payment_id}")
            print(f"  会员: {member_name}")
            print(f"  金额: ¥{payment.amount}")
            print(f"  类型: {payment.payment_type}")
            print(f"  状态: {payment.status.value}")
            print(f"  时间: {payment.payment_date}")
            if payment.description:
                print(f"  描述: {payment.description}")
            print("-" * 20)

    def statistics_menu(self):
        """统计报表菜单"""
        while True:
            print("\n" + "-"*30)
            print("统计报表")
            print("-"*30)
            print("1. 会员统计")
            print("2. 课程统计")
            print("3. 收入统计")
            print("4. 返回主菜单")

            choice = input("请选择: ").strip()

            if choice == "1":
                self.show_member_statistics()
            elif choice == "2":
                self.show_course_statistics()
            elif choice == "3":
                self.show_revenue_statistics()
            elif choice == "4":
                break
            else:
                print("无效选择!")

    def show_member_statistics(self):
        """显示会员统计"""
        stats = self.get_member_statistics()
        print("\n会员统计报表:")
        print(f"总会员数: {stats['total_members']}")
        print(f"有效会员数: {stats['active_members']}")
        print(f"过期会员数: {stats['expired_members']}")
        print("\n会员类型分布:")
        for member_type, count in stats['member_type_stats'].items():
            print(f"  {member_type}: {count}人")

    def show_course_statistics(self):
        """显示课程统计"""
        stats = self.get_course_statistics()
        print("\n课程统计报表:")
        print(f"总课程数: {stats['total_courses']}")
        print(f"总预约数: {stats['total_bookings']}")
        print("\n课程受欢迎程度:")
        for course_name, booking_count in stats['course_popularity'].items():
            print(f"  {course_name}: {booking_count}次预约")

    def show_revenue_statistics(self):
        """显示收入统计"""
        stats = self.get_revenue_statistics()
        print("\n收入统计报表:")
        print(f"总收入: ¥{stats['total_revenue']}")
        print(f"待收费用: ¥{stats['pending_revenue']}")
        print("\n收入分类:")
        for payment_type, amount in stats['revenue_by_type'].items():
            print(f"  {payment_type}: ¥{amount}")


def main():
    """主函数"""
    system = GymManagementSystem()
    system.run()


if __name__ == "__main__":
    main()