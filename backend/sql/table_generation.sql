use damogo;
create table  if not exists if not exists damogo.customer_credit
(
	customer_credit_id int auto_increment comment 'customer credit id'
		primary key,
	customer_user_id int null comment 'customer id',
	amount int null comment 'amount',
	balance int null comment 'balance',
	created_timestamp timestamp null comment 'created timestamep'
)
comment 'customer credit';
create index FK_CUSTOMER_CREDIT_CUSTOMER_USER_customer_user_id
	on customer_credit (customer_user_id)
;




create table  if not exists customer_favorite_store
(
	customer_favorite_store_id int auto_increment comment 'customer store favorite id'
		primary key,
	customer_user_id int null comment 'customer id',
	store_id int not null comment 'store_id',
	favorite_order int null
)
comment 'customer store favorite'
;

create index FK_CUSTOMER_FAVORITE_STORE_CUSTOMER_USER_customer_user_id
	on customer_favorite_store (customer_user_id)
;

create index FK_CUSTOMER_FAVORITE_STORE_store_id_STORE_store_id
	on customer_favorite_store (store_id)
;

create table  if not exists customer_user
(
	customer_user_id int auto_increment comment 'customer id'
		primary key,
	name varchar(45) null comment 'customer name',
	password varchar(45) null comment 'password',
	email varchar(45) null comment 'email address',
	user_id varchar(45) null comment 'nickname'
)
comment 'customer table'
;

alter table  if not exists customer_credit
	add constraint FK_CUSTOMER_CREDIT_CUSTOMER_USER_customer_user_id
		foreign key (customer_user_id) references damogo.customer_user (customer_user_id)
;

alter table  if not exists customer_favorite_store
	add constraint FK_CUSTOMER_FAVORITE_STORE_CUSTOMER_USER_customer_user_id
		foreign key (customer_user_id) references damogo.customer_user (customer_user_id)
;

create table  if not exists order_detail
(
	order_item_id int auto_increment
		primary key,
	ORDER_MAIN_id int null,
	store_offer_id int null,
	order_item_status_code varchar(10) null,
	order_item_quantity int null,
	order_item_price int null
)
;

create index FK_ORDER_DETAIL_ORDER_MAIN_id_ORDER_MAIN_ORDER_MAIN_id
	on order_detail (ORDER_MAIN_id)
;

create index FK_ORDER_DETAIL_REF_ORDER_ITEM_STATUS_CODE_code
	on order_detail (order_item_status_code)
;

create index FK_ORDER_DETAIL_STORE_OFFER_store_offer_id
	on order_detail (store_offer_id)
;

create table  if not exists order_main
(
	ORDER_MAIN_id int auto_increment comment 'order id'
		primary key,
	customer_user_id int null comment 'customer id(user id)',
	created_time timestamp null comment 'Time stamp Creation',
	qr_image_path varchar(255) null comment 'qr code image',
	distance decimal(18,2) null comment 'constraint: 10 km',
	order_status_code varchar(10) null comment 'r:reserved, i :in-progress,  c: completed',
	customer_loc_lat int null,
	custoemr_loc_alt int null,
	modified_time datetime null,
	purchased_time datetime null,
	receipt_code varchar(20) null,
	constraint FK_ORDER_MAIN_customer_user_id_CUSTOMER_USER_customer_user_id
		foreign key (customer_user_id) references damogo.customer_user (customer_user_id)
)
comment 'order'
;

create index FK_ORDER_MAIN_customer_user_id_CUSTOMER_USER_customer_user_id
	on order_main (customer_user_id)
;

alter table  if not exists order_detail
	add constraint FK_ORDER_DETAIL_ORDER_MAIN_id_ORDER_MAIN_ORDER_MAIN_id
		foreign key (ORDER_MAIN_id) references damogo.order_main (ORDER_MAIN_id)
;

create table  if not exists order_pickup
(
	order_pickup_id int auto_increment
		primary key,
	ORDER_MAIN_id int null,
	pickup_qr_code_image varchar(45) null,
	pickup_status int null,
	order_pickup_time datetime null,
	constraint FK_ORDER_PICKUP_ORDER_MAIN_id_ORDER_MAIN_ORDER_MAIN_id
		foreign key (ORDER_MAIN_id) references damogo.order_main (ORDER_MAIN_id)
)
;

create index FK_ORDER_PICKUP_ORDER_MAIN_id_ORDER_MAIN_ORDER_MAIN_id
	on order_pickup (ORDER_MAIN_id)
;

create table  if not exists ref_order_item_status_code
(
	order_item_status_code varchar(10) not null comment 'ORD 01: placed on order, ORD02: paid, ORD03 : pickeup, CAN01: canceled before payment, CNA02: CANcel after payment, PIK01: pickedup, PIK02:not pickedup,'
		primary key,
	description varchar(200) null
)
;

alter table  if not exists order_detail
	add constraint FK_ORDER_DETAIL_REF_ORDER_ITEM_STATUS_CODE_code
		foreign key (order_item_status_code) references damogo.ref_order_item_status_code (order_item_status_code)
;

create table  if not exists ref_order_status_code
(
	order_status_code varchar(10) not null comment 'ORD 01: placed on order, ORD02: paid, ORD03 : pickeup, CAN01: canceled before payment, CNA02: CANcel after payment, PIK01: pickedup, PIK02:not pickedup,'
		primary key,
	description varchar(200) null
)
;

create table  if not exists store
(
	store_id int auto_increment comment 'store_id'
		primary key,
	active_status int null comment '0: inactive, 1: active',
	store_name varchar(45) null comment 'store_name',
	owner_name varchar(100) null comment 'owner name',
	store_user_id int null comment 'owner user id',
	postal_address varchar(250) null comment 'address',
	lat decimal(10,8) null comment 'Latitude',
	alt decimal(11,8) null comment 'Altitude',
	phone_num varchar(20) null comment 'phone number',
	homepage varchar(255) null comment 'homepage',
	open_hours varchar(20) null comment 'store open hours',
	open_days varchar(20) null comment 'store open days(0-6)',
	store_image_path varchar(255) null comment 'store image path',
	store_type varchar(45) null comment 'Restaurant, Bakery, Convenient Store'
)
comment 'Store'
;

alter table  if not exists customer_favorite_store
	add constraint FK_CUSTOMER_FAVORITE_STORE_store_id_STORE_store_id
		foreign key (store_id) references damogo.store (store_id)
;

create table  if not exists store_offer
(
	offer_id int auto_increment comment 'offer id'
		primary key,
	product_id int null comment 'product_id from store_product',
	offer_state varchar(3) null comment 'null : not sold, not reserved, R: reserved, S: sold, P:pickedup',
	active_status int(1) default '1' null comment '0:inactive, 1 : active',
	created_user int not null comment 'creator store user_id',
	created_time timestamp default CURRENT_TIMESTAMP not null comment 'offer id timestamp'
)
comment 'available offer'
;

create index FK_STORE_OFFER_product_id_STORE_PRODUCT_store_product_id
	on store_offer (product_id)
;

alter table  if not exists order_detail
	add constraint FK_ORDER_DETAIL_STORE_OFFER_store_offer_id
		foreign key (store_offer_id) references damogo.store_offer (offer_id)
;

create table  if not exists store_product
(
	product_id int auto_increment comment 'product_id'
		primary key,
	store_id int null comment 'store_id',
	product_type varchar(1) null,
	product_name varchar(45) null comment 'product name',
	original_price int null,
	sale_price int null,
	discount int null,
	unit varchar(45) null comment 'T.B.D',
	pickup_start_time varchar(20) null,
	pickup_end_time varchar(20) null,
	image_path varchar(255) null comment 'product image',
	created_user int not null comment 'create user id',
	created_time timestamp default CURRENT_TIMESTAMP not null comment 'created timestamp',
	active_status int default '1' null comment '0: inactive, 1 : active default is 1 unless it is delted',
	constraint FK_STORE_PRODUCT_store_id_STORE_store_id
		foreign key (store_id) references damogo.store (store_id)
)
comment 'product_template'
;

create index FK_STORE_PRODUCT_store_id_STORE_store_id
	on store_product (store_id)
;

alter table  if not exists store_offer
	add constraint FK_STORE_OFFER_product_id_STORE_PRODUCT_store_product_id
		foreign key (product_id) references damogo.store_product (product_id)
;

create table  if not exists store_review
(
	store_review_id int auto_increment comment 'review id'
		primary key,
	customersorder_user_id int null comment 'customer id(user id)',
	store_id int null comment 'store_id',
	rating int null comment 'rating score(1-5)',
	comment varchar(255) null comment 'review comment',
	constraint FK_STORE_REVIEW_CUSTOMER_USER_customer_user_id
		foreign key (customersorder_user_id) references damogo.customer_user (customer_user_id),
	constraint FK_STORE_REVIEW_store_id_STORE_store_id
		foreign key (store_id) references damogo.store (store_id)
)
comment 'store review'
;

create index FK_STORE_REVIEW_CUSTOMER_USER_customer_user_id
	on store_review (customersorder_user_id)
;

create index FK_STORE_REVIEW_store_id_STORE_store_id
	on store_review (store_id)
;

create table  if not exists store_session
(
	hashed_id char(64) not null,
	ip_address varchar(45) not null,
	user_id int not null,
	login_type char not null comment 'C: customer , S: store manager',
	action_time timestamp default CURRENT_TIMESTAMP not null,
	request text null,
	login_user_id varchar(100) null,
	last_activity int null
)
comment 'keep the history of session information'
;

create table  if not exists store_supply_order
(
	supply_order_id int auto_increment comment 'supply product order id'
		primary key,
	store_id int null comment 'store_id',
	supply_product_id int null comment 'supply item id',
	quantity int null comment 'quantity',
	created_time timestamp null comment 'order time stamp',
	constraint FK_STORE_SUPPLY_ORDER_store_id_STORE_store_id
		foreign key (store_id) references damogo.store (store_id)
)
comment 'supply product order'
;

create index FK_STORE_SUPPLY_ORDER_store_id_STORE_store_id
	on store_supply_order (store_id)
;

create table  if not exists store_supply_product
(
	supply_product_id int auto_increment comment 'supply item id'
		primary key,
	name varchar(45) null comment 'supply product name',
	price int null,
	comment varchar(255) null comment 'detail'
)
comment 'supply product'
;

create table  if not exists store_user
(
	store_user_id int auto_increment comment 'user_id'
		primary key,
	store_id int null comment 'store_id',
	first_name varchar(45) null comment 'user name',
	last_name varchar(45) null comment 'user name',
	level int null comment '0: inactive, 1: employee, 2: manager',
	created_time timestamp null comment 'Time stamp Creation',
	modified_time timestamp null comment 'update time stamp',
	password char(64) null comment 'SHA256 encrypted password',
	login_user_id varchar(45) null comment 'nickname',
	email varchar(256) null,
	login_attempt int default '0' null,
	constraint FK_STORE_USER_STORE_store_id
		foreign key (store_id) references damogo.store (store_id),
	constraint FK_STORE_USER_store_id_STORE_store_id
		foreign key (store_id) references damogo.store (store_id)
)
comment 'Store_User'
;

create index FK_STORE_USER_STORE_store_id
	on store_user (store_id)
;

commit;
